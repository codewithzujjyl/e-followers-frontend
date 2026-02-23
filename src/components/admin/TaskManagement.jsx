import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    ListTodo,
    Plus,
    Edit,
    Trash2,
    Save,
    X,
    ArrowLeft,
    CheckCircle,
    XCircle,
    Loader,
    Star,
    Eye,
    EyeOff,
    Sparkles,
    Instagram,
    Youtube,
    Twitter,
    Facebook,
    Linkedin,
    Globe,
    Camera,
    Link2,
    Users,
    Award
} from 'lucide-react';
import taskApi from '../../api/taskApi';
import { toast } from 'react-hot-toast';

export default function TaskManagement({ onBack }) {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [message, setMessage] = useState({ type: '', text: '' });

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        platform: 'Instagram',
        profileImage: '',
        profileLink: '',
        profileHandle: '',
        category: 'Technology',
        followers: 1000,
        reward: 200,
        featured: false,
        active: true,
        wildcard: false,
        minFollowTime: 2
    });

 const platforms = [
    { value: 'Instagram', icon: Instagram, color: 'from-purple-500 to-pink-500' },
    { value: 'YouTube', icon: Youtube, color: 'from-red-500 to-red-600' },
    { value: 'Twitter', icon: Twitter, color: 'from-blue-400 to-blue-500' },
    { value: 'Facebook', icon: Facebook, color: 'from-blue-600 to-blue-700' },
    { value: 'LinkedIn', icon: Linkedin, color: 'from-blue-700 to-blue-800' },
    { value: 'TikTok', icon: Camera, color: 'from-black to-gray-800' },  // ✅ ADDED
    { value: 'Other', icon: Globe, color: 'from-gray-500 to-gray-600' }
];

    const categories = [
        'Technology', 'Business', 'Programming', 'AI/ML', 'Marketing',
        'Entertainment', 'Gaming', 'Fashion', 'Travel', 'Food', 'Fitness',
        'Education', 'Music', 'Art', 'Photography', 'Sports'
    ];

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const tasks = await taskApi.getAllTasks();
            setTasks(tasks);
        } catch (error) {
            showMessage('error', 'Failed to load tasks');
        } finally {
            setLoading(false);
        }
    };

    const showMessage = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleEdit = (task) => {
        setEditingTask(task);
        setFormData({
            name: task.name || '',
            description: task.description || '',
            platform: task.platform || 'Instagram',
            profileImage: task.profileImage || '',
            profileLink: task.profileLink || '',
            profileHandle: task.profileHandle || '',
            category: task.category || 'Technology',
            followers: task.followers || 1000,
            reward: task.reward || 200,
            featured: task.featured || false,
            active: task.active !== false,
            wildcard: task.wildcard || false,
            minFollowTime: task.minFollowTime || 2
        });
        setShowForm(true);
    };

    const handleDelete = async (taskId, taskName) => {
        if (!window.confirm(`Are you sure you want to delete "${taskName}"?`)) {
            return;
        }
        
        try {
            await taskApi.deleteTask(taskId);
            toast.success('Task deleted successfully');
            fetchTasks();
        } catch (error) {
            toast.error(error.message || 'Failed to delete task');
        }
    };

    const handleToggleWildcard = async (taskId, currentStatus) => {
        try {
            const response = await taskApi.toggleWildcard(taskId);
            if (response.success) {
                toast.success(`Wildcard ${!currentStatus ? 'enabled' : 'disabled'}`);
                fetchTasks();
            }
        } catch (error) {
            toast.error(error.message || 'Failed to toggle wildcard');
        }
    };

    const handleToggleActive = async (task) => {
        try {
            await taskApi.updateTask(task.id, { ...task, active: !task.active });
            toast.success(`Task ${!task.active ? 'activated' : 'deactivated'}`);
            fetchTasks();
        } catch (error) {
            toast.error('Failed to update task status');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            if (editingTask) {
                await taskApi.updateTask(editingTask.id, formData);
                toast.success('Task updated successfully');
            } else {
                await taskApi.createTask(formData);
                toast.success('Task created successfully');
            }
            
            setShowForm(false);
            setEditingTask(null);
            setFormData({
                name: '',
                description: '',
                platform: 'Instagram',
                profileImage: '',
                profileLink: '',
                profileHandle: '',
                category: 'Technology',
                followers: 1000,
                reward: 200,
                featured: false,
                active: true,
                wildcard: false,
                minFollowTime: 2
            });
            fetchTasks();
        } catch (error) {
            toast.error(error.message || 'Failed to save task');
        }
    };

    const getPlatformIcon = (platform) => {
        const found = platforms.find(p => p.value === platform);
        return found?.icon || Globe;
    };

    const getPlatformColor = (platform) => {
        const found = platforms.find(p => p.value === platform);
        return found?.color || 'from-gray-500 to-gray-600';
    };

    if (loading) {
        return (
            <div className="flex justify-center py-12">
                <Loader className="w-12 h-12 text-purple-500 animate-spin" />
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6"
        >
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                    <ListTodo className="w-6 h-6 text-purple-500" />
                    <h2 className="text-xl font-bold dark:text-white">Task Management</h2>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => {
                            setEditingTask(null);
                            setFormData({
                                name: '',
                                description: '',
                                platform: 'Instagram',
                                profileImage: '',
                                profileLink: '',
                                profileHandle: '',
                                category: 'Technology',
                                followers: 1000,
                                reward: 200,
                                featured: false,
                                active: true,
                                wildcard: false,
                                minFollowTime: 2
                            });
                            setShowForm(true);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
                    >
                        <Plus className="w-4 h-4" />
                        Create New Task
                    </button>
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                    </button>
                </div>
            </div>

            {/* Message Display */}
            {message.text && (
                <div className={`mb-4 p-3 rounded-lg flex items-center gap-2 ${
                    message.type === 'success' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                    {message.type === 'success' ? 
                        <CheckCircle className="w-5 h-5" /> : 
                        <XCircle className="w-5 h-5" />
                    }
                    {message.text}
                </div>
            )}

            {/* Tasks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tasks.map((task) => {
                    const PlatformIcon = getPlatformIcon(task.platform);
                    const platformColor = getPlatformColor(task.platform);
                    
                    return (
                        <motion.div
                            key={task.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`relative border-2 rounded-xl overflow-hidden ${
                                !task.active ? 'opacity-60 border-gray-300 dark:border-gray-700' :
                                task.wildcard ? 'border-yellow-400 shadow-lg' : 'border-gray-200 dark:border-gray-700'
                            }`}
                        >
                            {task.wildcard && (
                                <div className="absolute top-2 right-2">
                                    <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                                        <Sparkles className="w-3 h-3" /> WILDCARD
                                    </span>
                                </div>
                            )}
                            
                            {task.featured && (
                                <div className="absolute top-2 left-2">
                                    <span className="bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                                        <Star className="w-3 h-3" /> FEATURED
                                    </span>
                                </div>
                            )}
                            
                            <div className={`p-4 bg-gradient-to-r ${platformColor} text-white`}>
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                                            <PlatformIcon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold">{task.name}</h3>
                                            <p className="text-xs opacity-90">@{task.profileHandle}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-1">
                                        <button
                                            onClick={() => handleEdit(task)}
                                            className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg"
                                            title="Edit"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleToggleWildcard(task.id, task.wildcard)}
                                            className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg"
                                            title="Toggle Wildcard"
                                        >
                                            <Sparkles className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleToggleActive(task)}
                                            className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg"
                                            title={task.active ? 'Deactivate' : 'Activate'}
                                        >
                                            {task.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                                        </button>
                                        <button
                                            onClick={() => handleDelete(task.id, task.name)}
                                            className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-4 dark:bg-gray-800">
                                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
                                    {task.description}
                                </p>
                                
                                <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                                    <div className="flex items-center gap-1">
                                        <Users className="w-3 h-3 text-gray-400" />
                                        <span>{task.followers?.toLocaleString()} followers</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Award className="w-3 h-3 text-yellow-500" />
                                        <span>{task.reward} pts</span>
                                    </div>
                                    <div className="col-span-2 text-gray-500">
                                        Category: {task.category}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between text-xs">
                                    <a
                                        href={task.profileLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline flex items-center gap-1"
                                    >
                                        <Link2 className="w-3 h-3" />
                                        View Profile
                                    </a>
                                    <span className="text-gray-500">
                                        Min: {task.minFollowTime} min
                                    </span>
                                </div>

                                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 flex justify-between">
                                    <span className="text-xs text-gray-400">
                                        Completions: {task.totalCompletions || 0}
                                    </span>
                                    <span className={`text-xs ${
                                        task.successRate > 80 ? 'text-green-600' : 'text-orange-600'
                                    }`}>
                                        Success: {task.successRate || 100}%
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Create/Edit Task Modal */}
            {showForm && (
                <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto">
                    <motion.div
                        initial={{ scale: 0.9, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold dark:text-white">
                                {editingTask ? 'Edit Task' : 'Create New Task'}
                            </h3>
                            <button
                                onClick={() => setShowForm(false)}
                                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Basic Info */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">
                                        Profile Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                                        placeholder="Tech World"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">
                                        Handle *
                                    </label>
                                    <input
                                        type="text"
                                        name="profileHandle"
                                        value={formData.profileHandle}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                                        placeholder="@techworld"
                                    />
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    rows="2"
                                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                                    placeholder="Tech influencer • Gadget reviews"
                                />
                            </div>

                            {/* Platform & Category */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">
                                        Platform *
                                    </label>
                                    <select
                                        name="platform"
                                        value={formData.platform}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                                    >
                                        {platforms.map(p => (
                                            <option key={p.value} value={p.value}>{p.value}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">
                                        Category
                                    </label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                                    >
                                        {categories.map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Profile Links */}
                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">
                                    Profile Link *
                                </label>
                                <input
                                    type="url"
                                    name="profileLink"
                                    value={formData.profileLink}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                                    placeholder="https://instagram.com/techworld"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1 dark:text-gray-300">
                                    Profile Image URL
                                </label>
                                <input
                                    type="url"
                                    name="profileImage"
                                    value={formData.profileImage}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                                    placeholder="https://example.com/image.jpg"
                                />
                            </div>

                            {/* Numbers */}
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">
                                        Followers
                                    </label>
                                    <input
                                        type="number"
                                        name="followers"
                                        value={formData.followers}
                                        onChange={handleInputChange}
                                        min="0"
                                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">
                                        Reward (pts)
                                    </label>
                                    <input
                                        type="number"
                                        name="reward"
                                        value={formData.reward}
                                        onChange={handleInputChange}
                                        min="0"
                                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 dark:text-gray-300">
                                        Min Follow Time
                                    </label>
                                    <input
                                        type="number"
                                        name="minFollowTime"
                                        value={formData.minFollowTime}
                                        onChange={handleInputChange}
                                        min="1"
                                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700"
                                    />
                                </div>
                            </div>

                            {/* Checkboxes */}
                            <div className="flex items-center gap-6">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name="featured"
                                        checked={formData.featured}
                                        onChange={handleInputChange}
                                        className="w-4 h-4"
                                    />
                                    <span className="text-sm dark:text-gray-300">Featured</span>
                                </label>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name="wildcard"
                                        checked={formData.wildcard}
                                        onChange={handleInputChange}
                                        className="w-4 h-4"
                                    />
                                    <span className="text-sm dark:text-gray-300">Wildcard</span>
                                </label>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name="active"
                                        checked={formData.active}
                                        onChange={handleInputChange}
                                        className="w-4 h-4"
                                    />
                                    <span className="text-sm dark:text-gray-300">Active</span>
                                </label>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center gap-2"
                                >
                                    <Save className="w-4 h-4" />
                                    {editingTask ? 'Update Task' : 'Create Task'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </motion.div>
    );
}