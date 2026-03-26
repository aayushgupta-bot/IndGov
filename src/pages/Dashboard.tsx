import React from 'react';
import { AlertCircle, CheckCircle2, Clock, FileText } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

interface DashboardProps {
  setCurrentPage: (page: string) => void;
}

function Dashboard({ setCurrentPage }: DashboardProps) {
  const quickLinks = [
    { title: 'Aadhaar Services', icon: '🪪', count: 25, description: 'Update, download or verify Aadhaar', type: 'aadhaar-services' },
    { title: 'PAN Card Services', icon: '💳', count: 18, description: 'Apply, correct or link PAN', type: 'pan-services' },
    { title: 'Voter ID Services', icon: '🗳️', count: 15, description: 'Register, update or download voter ID', type: 'voter-id-services' },
    { title: 'Ration Card Services', icon: '🏪', count: 22, description: 'Apply, renew or update ration card', type: 'ration-card-services' },
    { title: 'Water Supply', icon: '💧', count: 12, description: 'Report water issues or request connection', type: 'water-supply' },
    { title: 'Electricity', icon: '⚡', count: 8, description: 'Power-related complaints and requests', type: 'electricity' },
    { title: 'Road Maintenance', icon: '🛣️', count: 15, description: 'Report road issues or damages', type: 'road-maintenance' },
    { title: 'Waste Management', icon: '🗑️', count: 5, description: 'Garbage collection and disposal issues', type: 'waste-management' },
    { title: 'Passport Services', icon: '🛂', count: 20, description: 'Apply or renew passport', type: 'passport-services' },
    { title: 'Driving License', icon: '🚗', count: 10, description: 'Apply or renew driving license', type: 'driving-license' },
    { title: 'Birth/Death Certificate', icon: '👶', count: 30, description: 'Apply for birth/death certificate', type: 'birth-death-certificate' },
    { title: 'Other Services', icon: '🗂️', count: 7, description: 'Miscellaneous government services', type: 'other-services' },
  ];

  const recentRequests = [
    { id: 'REQ001', type: 'Aadhaar Update', status: 'In Progress', date: '2024-03-15' },
    { id: 'REQ002', type: 'PAN Card Link', status: 'Completed', date: '2024-03-14' },
    { id: 'REQ003', type: 'Voter ID Registration', status: 'Pending', date: '2024-03-13' },
    { id: 'REQ004', type: 'Water Supply', status: 'In Progress', date: '2024-03-12' },
  ];

  const ServiceCard = ({ link, setCurrentPage }) => {
    const isTouchDevice = typeof window !== 'undefined' && 'ontouchstart' in window;
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-100, 100], [15, -15]);
    const rotateY = useTransform(x, [-100, 100], [-15, 15]);

    const handleMouseMove = (event) => {
      if (isTouchDevice) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set(event.clientX - centerX);
      y.set(event.clientY - centerY);
    };

    const handleMouseLeave = () => {
      if (isTouchDevice) return;
      x.set(0);
      y.set(0);
    };

    return (
      <motion.div
        className="relative perspective-1000"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => {
          setCurrentPage('submit');
          localStorage.setItem('selectedService', link.type);
        }}
      >
        <motion.div
          style={
            isTouchDevice
              ? {}
              : { rotateX, rotateY, transformStyle: "preserve-3d" }
          }
          whileHover={isTouchDevice ? {} : { scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-md border border-gray-200 hover:border-purple-500 transition-all cursor-pointer group"
        >
          <motion.div
            className="text-4xl mb-3"
            whileHover={isTouchDevice ? {} : { y: [-2, 4, -2] }}
            transition={{ duration: 0.6, repeat: Infinity, repeatType: 'loop' }}
          >
            {link.icon}
          </motion.div>
          <h3 className="font-semibold text-gray-800">{link.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{link.count} active requests</p>
          <p className="text-xs text-gray-500 mt-2 line-clamp-2">{link.description}</p>
          {!isTouchDevice && (
            <motion.div
              className="absolute inset-0 bg-purple-400/5 rounded-xl"
              style={{ rotateX, rotateY, transformStyle: "preserve-3d", zIndex: -1 }}
            />
          )}
        </motion.div>
      </motion.div>
    );
  };

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10 perspective-1000">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 animate-gradient">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-white/10 backdrop-blur-3xl rounded-full"
              style={{
                width: Math.random() * 300 + 50,
                height: Math.random() * 300 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                transformStyle: 'preserve-3d',
              }}
              animate={{ rotateX: [0, 360], rotateY: [0, 360], scale: [1, 1.2, 1], z: [0, 100, 0] }}
              transition={{ duration: Math.random() * 20 + 10, repeat: Infinity, ease: "linear" }}
            />
          ))}
        </div>
      </div>

      <div className="space-y-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div whileHover={{ scale: 1.05, rotateY: 10 }} className="bg-white/80 backdrop-blur-lg rounded-lg p-6 border border-blue-100 shadow-lg hover:shadow-xl transition-all transform-gpu">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total Requests</p>
                <h3 className="text-2xl font-bold text-blue-700 mt-1">156</h3>
              </div>
              <FileText className="w-8 h-8 text-blue-500" />
            </div>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05, rotateY: 10 }} className="bg-white/80 backdrop-blur-lg rounded-lg p-6 border border-green-100 shadow-lg hover:shadow-xl transition-all transform-gpu">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Resolved</p>
                <h3 className="text-2xl font-bold text-green-700 mt-1">89</h3>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-500" />
            </div>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05, rotateY: 10 }} className="bg-white/80 backdrop-blur-lg rounded-lg p-6 border border-yellow-100 shadow-lg hover:shadow-xl transition-all transform-gpu">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600 font-medium">In Progress</p>
                <h3 className="text-2xl font-bold text-yellow-700 mt-1">45</h3>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05, rotateY: 10 }} className="bg-white/80 backdrop-blur-lg rounded-lg p-6 border border-red-100 shadow-lg hover:shadow-xl transition-all transform-gpu">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600 font-medium">Pending</p>
                <h3 className="text-2xl font-bold text-red-700 mt-1">22</h3>
              </div>
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
          </motion.div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Government & Utility Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {quickLinks.map((link) => (
              <ServiceCard key={link.title} link={link} setCurrentPage={setCurrentPage} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Requests</h2>
          <motion.div whileHover={{ scale: 1.01 }} className="bg-white/80 backdrop-blur-lg rounded-lg shadow-lg border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-200">
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Request ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentRequests.map((request) => (
                    <motion.tr
                      key={request.id}
                      whileHover={{ backgroundColor: 'rgba(243, 244, 246, 0.5)' }}
                      className="hover:bg-gray-50/50"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">{request.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{request.type}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${request.status === 'Completed' ? 'bg-green-100 text-green-700' : request.status === 'In Progress' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>
                          {request.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{request.date}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        <footer className="mt-12 border-t border-gray-200 pt-6">
          <p className="text-center text-sm text-gray-500">Copyright ©️ 2025 Rishabh. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}

export default Dashboard;