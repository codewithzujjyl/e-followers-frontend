import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    Star, 
    TrendingUp, 
    Users, 
    Award,
    Crown,
    Sparkles,
    Loader
} from 'lucide-react';
import planApi from '../../api/planApi';
import { toast } from 'react-hot-toast';

export default function PopularPlans() {
    const navigate = useNavigate();
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPopularPlans();
    }, []);

    const fetchPopularPlans = async () => {
        try {
            const data = await planApi.getPopularPlans();
            setPlans(data);
        } catch (error) {
            toast.error('Failed to load popular plans');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-8">
                <Loader className="w-8 h-8 text-purple-500 animate-spin" />
            </div>
        );
    }

    if (plans.length === 0) return null;

    return (
        <div className="bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl p-6 text-white">
            <div className="flex items-center gap-2 mb-4">
                <Crown className="w-6 h-6" />
                <h3 className="text-lg font-bold">Most Popular Plans</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {plans.map((plan) => (
                    <motion.div
                        key={plan.id}
                        whileHover={{ scale: 1.05 }}
                        className="bg-white/20 backdrop-blur rounded-xl p-4 cursor-pointer"
                        onClick={() => navigate(`/plans/${plan.id}`)}
                    >
                        <div className="text-3xl mb-2">{plan.icon}</div>
                        <h4 className="font-bold">{plan.name}</h4>
                        <p className="text-2xl font-bold mt-2">Rs. {plan.amount}</p>
                        <div className="flex items-center gap-2 mt-2 text-sm">
                            <Users className="w-4 h-4" />
                            <span>{plan.guaranteedFollowers} followers</span>
                        </div>
                        {plan.popular && (
                            <div className="absolute top-2 right-2">
                                <Star className="w-4 h-4 text-yellow-300 fill-current" />
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}