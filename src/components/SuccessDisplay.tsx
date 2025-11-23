import { CheckCircle2, Mail, Phone, User, Calendar } from 'lucide-react';
import type { Registration } from '../types/registration';

interface SuccessDisplayProps {
  registration: Registration;
  onNewRegistration: () => void;
}

export function SuccessDisplay({ registration, onNewRegistration }: SuccessDisplayProps) {
  const formattedDate = new Date(registration.created_at).toLocaleString('en-US', {
    dateStyle: 'full',
    timeStyle: 'short'
  });

  return (
    <div className="text-center space-y-6">
      <div className="flex justify-center">
        <div className="bg-green-100 p-4 rounded-full animate-bounce">
          <CheckCircle2 className="w-16 h-16 text-green-600" />
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
        <p className="text-gray-600">Your information has been submitted successfully.</p>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 space-y-4 text-left">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Registration Details</h3>

        <div className="flex items-start space-x-3">
          <User className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="text-sm text-gray-500">Full Name</p>
            <p className="font-medium text-gray-900">{registration.full_name}</p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="text-sm text-gray-500">Email Address</p>
            <p className="font-medium text-gray-900">{registration.email}</p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Phone className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="text-sm text-gray-500">Phone Number</p>
            <p className="font-medium text-gray-900">{registration.phone}</p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="text-sm text-gray-500">Registration Date</p>
            <p className="font-medium text-gray-900">{formattedDate}</p>
          </div>
        </div>
      </div>

      <button
        onClick={onNewRegistration}
        className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
      >
        New Registration
      </button>
    </div>
  );
}
