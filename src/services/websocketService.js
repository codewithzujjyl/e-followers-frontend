import { Client } from '@stomp/stompjs';

class WebSocketService {
    constructor() {
        this.client = null;
        this.connected = false;
        this.subscriptions = new Map();
        this.messageHandlers = new Map();
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
    }

    connect(userId, token) {
        if (this.connected) return;

        console.log('🔌 Connecting to WebSocket...');

        // Use the correct WebSocket URL
        const brokerURL = 'ws://localhost:8080/ws';

        this.client = new Client({
            brokerURL: brokerURL,
            connectHeaders: {
                Authorization: `Bearer ${token}`
            },
            debug: (str) => {
                // Uncomment for debugging
                console.log('STOMP:', str);
            },
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000,
            
            onConnect: () => {
                console.log('✅ WebSocket connected successfully');
                this.connected = true;
                this.reconnectAttempts = 0;
                this.setupSubscriptions(userId);
                
                if (this.messageHandlers.has('connect')) {
                    this.messageHandlers.get('connect')({ connected: true });
                }
            },
            
            onStompError: (frame) => {
                console.error('❌ STOMP error', frame);
                if (this.messageHandlers.has('error')) {
                    this.messageHandlers.get('error')(frame);
                }
            },
            
            onDisconnect: () => {
                console.log('WebSocket disconnected');
                this.connected = false;
                
                if (this.messageHandlers.has('disconnect')) {
                    this.messageHandlers.get('disconnect')({ connected: false });
                }
            },
            
            onWebSocketClose: (event) => {
                console.log('WebSocket closed', event);
                this.connected = false;
                this.attemptReconnect(userId, token);
            }
        });

        this.client.activate();
    }

    attemptReconnect(userId, token) {
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            console.log(`🔄 Reconnect attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts}`);
            
            const delay = 5000 * Math.pow(2, this.reconnectAttempts - 1);
            
            setTimeout(() => {
                if (!this.connected) {
                    this.connect(userId, token);
                }
            }, delay);
        } else {
            console.log('❌ Max reconnect attempts reached');
            if (this.messageHandlers.has('maxReconnect')) {
                this.messageHandlers.get('maxReconnect')({ 
                    message: 'Unable to connect to server' 
                });
            }
        }
    }

    setupSubscriptions(userId) {
        if (!this.client || !this.connected) {
            console.warn('Cannot setup subscriptions - not connected');
            return;
        }

        console.log('Setting up WebSocket subscriptions for user:', userId);

        // User-specific notifications
        this.subscribe(`/user/${userId}/queue/notifications`, (message) => {
            this.handleMessage('notification', message);
        });

        // Task progress updates
        this.subscribe(`/user/${userId}/queue/task-progress`, (message) => {
            this.handleMessage('taskProgress', message);
        });

        // Moderator notifications (if user is moderator/admin)
        this.subscribe('/topic/moderator-notifications', (message) => {
            this.handleMessage('moderatorNotification', message);
        });

        // Pending count updates
        this.subscribe('/topic/moderator-count', (message) => {
            this.handleMessage('pendingCount', message);
        });

        // Leaderboard updates
        this.subscribe('/topic/leaderboard', (message) => {
            this.handleMessage('leaderboard', message);
        });

        // Live user count updates
        this.subscribe('/topic/user-count', (message) => {
            this.handleMessage('userCount', message);
        });

        console.log('✅ Subscriptions setup complete');
    }

    subscribe(destination, callback) {
        if (!this.client || !this.connected) {
            console.warn(`WebSocket not connected, cannot subscribe to ${destination}`);
            
            setTimeout(() => {
                if (this.connected) {
                    this.subscribe(destination, callback);
                }
            }, 1000);
            return;
        }

        try {
            const subscription = this.client.subscribe(destination, (message) => {
                try {
                    const payload = JSON.parse(message.body);
                    callback(payload);
                } catch (error) {
                    console.error('Error parsing message:', error);
                    callback(message.body);
                }
            });

            this.subscriptions.set(destination, subscription);
            console.log(`Subscribed to ${destination}`);
        } catch (error) {
            console.error(`Error subscribing to ${destination}:`, error);
        }
    }

    unsubscribe(destination) {
        const subscription = this.subscriptions.get(destination);
        if (subscription) {
            try {
                subscription.unsubscribe();
                this.subscriptions.delete(destination);
                console.log(`Unsubscribed from ${destination}`);
            } catch (error) {
                console.error(`Error unsubscribing from ${destination}:`, error);
            }
        }
    }

    registerHandler(type, handler) {
        this.messageHandlers.set(type, handler);
    }

    removeHandler(type) {
        this.messageHandlers.delete(type);
    }

    handleMessage(type, message) {
        const handler = this.messageHandlers.get(type);
        if (handler) {
            handler(message);
        }
    }

    send(destination, payload) {
        if (!this.client || !this.connected) {
            console.warn('WebSocket not connected, cannot send message');
            return false;
        }

        try {
            this.client.publish({
                destination: destination,
                body: JSON.stringify(payload)
            });
            return true;
        } catch (error) {
            console.error('Error sending message:', error);
            return false;
        }
    }

    disconnect() {
        console.log('Disconnecting WebSocket...');
        
        this.subscriptions.forEach((_, destination) => {
            this.unsubscribe(destination);
        });
        
        this.subscriptions.clear();
        this.messageHandlers.clear();
        
        if (this.client) {
            try {
                this.client.deactivate();
            } catch (error) {
                console.error('Error deactivating client:', error);
            }
            this.client = null;
        }
        
        this.connected = false;
        console.log('WebSocket disconnected');
    }

    isConnected() {
        return this.connected;
    }

    getConnectionStats() {
        return {
            connected: this.connected,
            reconnectAttempts: this.reconnectAttempts,
            subscriptionCount: this.subscriptions.size,
            handlerCount: this.messageHandlers.size
        };
    }
}

const websocketService = new WebSocketService();
export default websocketService;