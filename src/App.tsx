import { useState } from 'react';
import { RegistrationForm } from './components/RegistrationForm';
import { SuccessDisplay } from './components/SuccessDisplay';
import type { Registration } from './types/registration';

function App() {
  const [submittedRegistration, setSubmittedRegistration] = useState<Registration | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Online Registration
          </h1>
          <p className="text-gray-600 text-lg">
            Complete the form below to register
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {submittedRegistration ? (
            <SuccessDisplay
              registration={submittedRegistration}
              onNewRegistration={() => setSubmittedRegistration(null)}
            />
          ) : (
            <RegistrationForm onSuccess={setSubmittedRegistration} />
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
