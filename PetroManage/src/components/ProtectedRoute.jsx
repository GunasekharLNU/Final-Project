import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

/**
 * ProtectedRoute Component
 * Protects routes based on user authentication and role permissions
 *
 * @param {React.Component} children - The component to render if authorized
 * @param {Array<string>} allowedRoles - Array of roles that can access this route
 */
export const ProtectedRoute = ({ children, allowedRoles = [] }) => {
    const user = useSelector((state) => state.user.user);
    const isLoggedIn = useSelector((state) => state.user.isLoggedIn);

    // If user is not logged in, redirect to login page
    if (!isLoggedIn || !user) {
        return <Navigate to="/login" replace />;
    }

    // If allowedRoles is empty, any authenticated user can access
    if (allowedRoles.length === 0) {
        return children;
    }

    // Check if user's role is in the allowed roles
    const hasAccess = allowedRoles.includes(user.role);

    if (!hasAccess) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center min-h-[80vh] px-4"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6"
                >
                    <ShieldAlert size={48} className="text-red-600" />
                </motion.div>

                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 text-center">
                    Access Denied
                </h1>

                <p className="text-gray-600 text-center mb-2 max-w-md">
                    You don't have permission to access this page.
                </p>

                <p className="text-sm text-gray-500 mb-8">
                    Required role: <span className="font-semibold text-orange-600">{allowedRoles.join(', ')}</span>
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => window.history.back()}
                        className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                    >
                        Go Back
                    </motion.button>

                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="/dashboard"
                        className="px-6 py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors"
                    >
                        Go to Dashboard
                    </motion.a>
                </div>
            </motion.div>
        );
    }

    // User has access, render the protected component
    return children;
};

