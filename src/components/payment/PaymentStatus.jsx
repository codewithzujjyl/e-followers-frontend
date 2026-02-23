import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    Clock, 
    CheckCircle, 
    XCircle, 
    RefreshCw,
    Loader,
    AlertCircle
} from 'lucide-react';
import paymentApi from '../../api/paymentApi';
import { toast } from 'react-hot-toast';

export default function PaymentStatus({ orderId, onComplete }) {
    const [status, setStatus] = useState('checking');
    const [payment, setPayment] = useState(null);
    const [checking, setChecking] = useState(false);

    const checkStatus = async () => {
        setChecking(true);
        try {
            const response = await paymentApi.getPaymentStatus(orderId);
            setPayment(response.data);
            setStatus(response.data.paymentStatus);
            
            if (response.data.paymentStatus === 'completed') {
                onComplete?.();
            }
        } catch (error) {
            toast.error('Failed to check payment status');
            setStatus('error');
        } finally {
            setChecking(false);
        }
    };

    useEffect(() => {
        checkStatus();
        const interval = setInterval(checkStatus, 5000);
        return () => clearInterval(interval);
    }, [orderId]);

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-bold mb-4 dark:text-white">Payment Status</h3>
            
            {status === 'checking' && (
                <div className="flex items-center gap-3">
                    <Loader className="w-5 h-5 animate-spin text-blue-500" />
                    <span>Checking payment status...</span>
                </div>
            )}

            {status === 'pending' && (
                <div className="space-y-4">
                    <div className="flex items-center gap-3 text-yellow-600">
                        <Clock className="w-8 h-8" />
                        <div>
                            <p className="font-bold">Payment Pending</p>
                            <p className="text-sm">Waiting for confirmation...</p>
                        </div>
                    </div>
                    
                    <button
                        onClick={checkStatus}
                        disabled={checking}
                        className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white rounded-lg"
                    >
                        <RefreshCw className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`} />
                        Check Again
                    </button>
                </div>
            )}

            {status === 'completed' && (
                <div className="flex items-center gap-3 text-green-600">
                    <CheckCircle className="w-8 h-8" />
                    <div>
                        <p className="font-bold">Payment Successful!</p>
                        <p className="text-sm">Transaction ID: {payment?.transactionId}</p>
                    </div>
                </div>
            )}

            {status === 'failed' && (
                <div className="flex items-center gap-3 text-red-600">
                    <XCircle className="w-8 h-8" />
                    <div>
                        <p className="font-bold">Payment Failed</p>
                        <p className="text-sm">Please try again or contact support</p>
                    </div>
                </div>
            )}

            {status === 'error' && (
                <div className="flex items-center gap-3 text-red-600">
                    <AlertCircle className="w-8 h-8" />
                    <div>
                        <p className="font-bold">Error Checking Status</p>
                        <button
                            onClick={checkStatus}
                            className="mt-2 text-sm underline"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}