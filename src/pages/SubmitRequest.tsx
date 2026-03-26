import React, { useState } from 'react';
import { Upload, MapPin } from 'lucide-react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const containerStyle = {
  width: '100%',
  height: '300px'
};

const center = {
  lat: 51.5074,
  lng: -0.1278
};

function SubmitRequest() {
  const location = useLocation();
  const selectedService = location.state?.selectedService;

  const [formData, setFormData] = useState({
    type: selectedService || '',
    subtype: '',
    description: '',
    location: '',
    priority: 'normal',
    coordinates: center,
    otherDetails: '',
  });

  const requestTypes = {
    'aadhaar-services': {
      label: 'Aadhaar Services',
      subtypes: ['Apply for new aadhar','Update Address', 'Update Mobile', 'Update Email', 'Download Aadhaar', 'Verify Aadhaar', 'Lost Aadhaar'],
      icon: '🪪'
    },
    'pan-services': {
      label: 'PAN Card Services',
      subtypes: ['New PAN Application', 'Correction in PAN', 'Link Aadhaar-PAN', 'Lost PAN Card', 'PAN Verification'],
      icon: '💳'
    },
    'voter-id-services': {
      label: 'Voter ID Services',
      subtypes: ['New Voter Registration', 'Address Change', 'Photo Update', 'Lost Voter ID', 'Name Correction'],
      icon: '🗳️'
    },
    'passport-services': {
      label: 'Passport Services',
      subtypes: ['New Passport', 'Passport Renewal', 'Police Verification', 'Name Change', 'Lost Passport', 'Tatkal Application'],
      icon: '🛂'
    },
    'driving-license': {
      label: 'Driving License',
      subtypes: ['New License', 'License Renewal', 'Address Change', 'Duplicate License', 'Test Appointment', 'Vehicle Category Addition'],
      icon: '🚗'
    },
    'birth-death-certificate': {
      label: 'Birth/Death Certificate',
      subtypes: ['New Birth Certificate', 'New Death Certificate', 'Correction in Certificate', 'Duplicate Certificate', 'Late Registration'],
      icon: '👶'
    },
    'ration-card-services': {
      label: 'Ration Card Services',
      subtypes: ['New Ration Card', 'Add Family Member', 'Address Change', 'Lost Ration Card', 'Category Change'],
      icon: '🏪'
    },
    'water-supply': {
      label: 'Water Supply',
      subtypes: ['No Water', 'Low Pressure', 'Water Quality', 'Pipe Leakage', 'Sewage Overflow', 'Storm Drain Issues'],
      icon: '💧'
    },
    'electricity': {
      label: 'Electricity',
      subtypes: ['Power Outage', 'Voltage Issues', 'Street Light', 'Wiring', 'Transformer Issues', 'Electric Pole Damage'],
      icon: '⚡'
    },
    'road-maintenance': {
      label: 'Road Maintenance',
      subtypes: ['Pothole', 'Road Damage', 'Traffic Signal', 'Street Sign', 'Road Marking', 'Speed Breaker', 'Drainage'],
      icon: '🛣️'
    },
    'waste-management': {
      label: 'Waste Management',
      subtypes: ['Garbage Collection', 'Bin Overflow', 'Illegal Dumping', 'Medical Waste', 'Industrial Waste'],
      icon: '🗑️'
    },
    'other': {
      label: 'Other Services',
      subtypes: ['General Inquiry', 'Technical Issue', 'Service Request', 'Complaint', 'Suggestion'],
      icon: '📝'
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleMapClick = (e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      setFormData({
        ...formData,
        coordinates: {
          lat: e.latLng.lat(),
          lng: e.latLng.lng()
        }
      });
    }
  };

  // Get the selected request type safely
  const selectedRequestType = formData.type ? requestTypes[formData.type as keyof typeof requestTypes] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto bg-white/80 backdrop-blur-lg rounded-lg shadow-lg border border-gray-200 p-6"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Request Type
              </label>
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value, subtype: '' })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select a request type</option>
                {Object.entries(requestTypes).map(([value, { label, icon }]) => (
                  <option key={value} value={value}>
                    {icon} {label}
                  </option>
                ))}
              </select>
            </div>

            {selectedRequestType && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Issue Type
                </label>
                <select
                  value={formData.subtype}
                  onChange={(e) =>
                    setFormData({ ...formData, subtype: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select an issue type</option>
                  {selectedRequestType.subtypes.map((subtype) => (
                    <option key={subtype} value={subtype}>
                      {subtype}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority
              </label>
              <div className="flex gap-4">
                {['normal', 'urgent'].map((priority) => (
                  <label key={priority} className="flex items-center">
                    <input
                      type="radio"
                      name="priority"
                      value={priority}
                      checked={formData.priority === priority}
                      onChange={(e) =>
                        setFormData({ ...formData, priority: e.target.value })
                      }
                      className="mr-2"
                    />
                    <span className="capitalize">{priority}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Describe your issue in detail"
                required
              />
            </div>

            {formData.type === 'other' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Details
                </label>
                <textarea
                  value={formData.otherDetails}
                  onChange={(e) =>
                    setFormData({ ...formData, otherDetails: e.target.value })
                  }
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Please provide any additional details that might help us understand your request better"
                />
              </div>
            )}
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="inline-block w-5 h-5 mr-1" />
                Select Location on Map
              </label>
              <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
                <GoogleMap
                  mapContainerStyle={containerStyle}
                  center={formData.coordinates}
                  zoom={13}
                  onClick={handleMapClick}
                  options={{
                    styles: [
                      {
                        featureType: "all",
                        elementType: "geometry",
                        stylers: [{ color: "#242f3e" }]
                      }
                    ]
                  }}
                >
                  <Marker position={formData.coordinates} />
                </GoogleMap>
              </LoadScript>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Street Address
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter the street address"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Attachments
              </label>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center"
              >
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-1 text-sm text-gray-600">
                  Drag and drop files here, or{' '}
                  <button
                    type="button"
                    className="text-blue-600 hover:text-blue-700"
                  >
                    browse
                  </button>
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Maximum file size: 10MB. Supported formats: JPG, PNG, PDF
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div className="flex justify-end">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Submit Request
          </motion.button>
        </div>
      </form>

      {/* Footer with Copyright */}
      <footer className="mt-12 border-t border-gray-200 pt-6">
        <p className="text-center text-sm text-gray-500">
          Copyright © 2025 Rishabh. All rights reserved.
        </p>
      </footer>
    </motion.div>
  );
}

export default SubmitRequest;