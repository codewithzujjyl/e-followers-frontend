import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    Users, 
    TrendingUp, 
    AlertTriangle,
    CheckCircle,
    Loader,
    Search,
    DollarSign
} from 'lucide-react';
import distributionApi from '../../api/distributionApi';
import userApi from '../../api/userApi';
import { toast } from 'react-hot-toast';

export default function UserCapacityCheck() {
    const [searchTerm, setSearchTerm] = useState('');
    const [user, setUser] = useState(null);
    const [capacity, setCapacity] = useState(null);
    const [loading, setLoading] = useState(false);
    const [simulating, setSimulating] = useState(false);
    const [tasksToSimulate, setTasksToSimulate] = useState(5);

    const searchUser = async () => {
        if (!searchTerm.trim()) return;
        
        setLoading(true);
        try {
            const userData = await userApi.findUser(searchTerm);
            setUser(userData);
            
            const capacityData = await distributionApi.checkUserCapacity(userData.id);
            setCapacity(capacityData);
        } catch (error) {
            toast.error('User not found');
            setUser(null);
            setCapacity(null);
        } finally {
            setLoading(false);
        }
    };

    const handleSimulate = async () => {
        if (!user) return;
        
        setSimulating(true);
        try {
            const result = await distributionApi.simulatePurchase(user.id, tasksToSimulate);
            toast.success(`Simulation: ${result.message}`);
        } catch (error) {
            toast.error(error.message || 'Simulation failed');
        } finally {
            setSimulating(false);
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold mb-4 dark:text-white flex items-center gap-2">
                <Users className="w-5 h-5" />
                User Capacity Check
            </h3>

            {/* Search */}
            <div className="flex gap-2 mb-6">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Enter user email or ID..."
                        className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-700"
                    />
                </div>
                <button
                    onClick={searchUser}
                    disabled={loading}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                    {loading ? <Loader className="w-5 h-5 animate-spin" /> : 'Search'}
                </button>
            </div>

            {/* User Info & Capacity */}
            {user && capacity && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                >
                    <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                        <h4 className="font-semibold mb-2">{user.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                        
                        <div className="grid grid-cols-2 gap-4 mt-4">
                            <div>
                                <p className="text-xs text-gray-500">Total Real Users</p>
                                <p className="text-xl font-bold">{capacity.totalRealUsers}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Followers Owed</p>
                                <p className="text-xl font-bold">{capacity.followersOwed}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Followers Consumed</p>
                                <p className="text-xl font-bold">{capacity.followersConsumed}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Remaining Capacity</p>
                                <p className="text-xl font-bold">{capacity.remainingCapacity}</p>
                            </div>
                        </div>

                        <div className={`mt-4 p-3 rounded-lg ${
                            capacity.canPurchaseMore 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-red-100 text-red-700'
                        }`}>
                            <div className="flex items-center gap-2">
                                {capacity.canPurchaseMore 
                                    ? <CheckCircle className="w-5 h-5" />
                                    : <AlertTriangle className="w-5 h-5" />
                                }
                                <span className="font-medium">
                                    {capacity.canPurchaseMore 
                                        ? 'Eligible for purchase' 
                                        : 'Cannot purchase more plans'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Simulation */}
                    <div className="border-t pt-4">
                        <h4 className="font-semibold mb-3">Simulate Purchase</h4>
                        <div className="flex gap-3">
                            <input
                                type="number"
                                value={tasksToSimulate}
                                onChange={(e) => setTasksToSimulate(parseInt(e.target.value))}
                                min="1"
                                className="w-24 px-3 py-2 border rounded-lg dark:bg-gray-700"
                            />
                            <button
                                onClick={handleSimulate}
                                disabled={simulating}
                                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
                            >
                                {simulating ? (
                                    <Loader className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>
                                        <DollarSign className="w-4 h-4" />
                                        Simulate Purchase
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}