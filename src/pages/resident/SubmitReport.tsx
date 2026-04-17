import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { saveComplaint } from '../../lib/storage';
import { generateReferenceNumber } from '../../lib/utils';
import { ShieldAlert, ArrowLeft, Upload, Loader2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface ReportFormData {
  fullName: string;
  contactNumber: string;
  address: string;
  incidentType: string;
  description: string;
  incidentDateTime: string;
  location: string;
  image?: FileList;
}

const SubmitReport: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<ReportFormData>();

  const onSubmit = async (data: ReportFormData) => {
    setIsSubmitting(true);
    try {
      const refNumber = generateReferenceNumber();
      let imageUrl = '';

      if (data.image && data.image[0]) {
        const imageFile = data.image[0];
        // Convert image to base64 for local storage
        const reader = new FileReader();
        imageUrl = await new Promise((resolve) => {
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(imageFile);
        });
      }

      saveComplaint({
        reference_number: refNumber,
        resident_name: data.fullName,
        contact_number: data.contactNumber,
        resident_address: data.address,
        incident_type: data.incidentType,
        description: data.description,
        incident_date_time: data.incidentDateTime,
        location: data.location,
        status: 'Pending',
        priority: 'Medium',
        image_url: imageUrl,
      } as any);

      setSubmittedRef(refNumber);
      toast.success('Report submitted successfully!');
    } catch (error) {
      console.error('Error submitting report:', error);
      toast.error('Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full card p-8 text-center">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-display font-bold mb-2">Report Submitted!</h2>
          <p className="text-slate-600 mb-8">Your incident report has been received and is being processed.</p>
          
          <div className="bg-slate-100 p-6 rounded-xl mb-8">
            <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Your Reference Number</p>
            <p className="text-2xl font-mono font-bold text-maroon-900">{submittedRef}</p>
            <p className="text-xs text-slate-400 mt-2">Please save this number to track your report status.</p>
          </div>
          
          <div className="flex flex-col gap-3">
            <Link to="/track" className="btn btn-primary w-full">
              Track Status Now
            </Link>
            <Link to="/" className="btn btn-secondary w-full">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-maroon-900 text-white py-4 px-4 md:px-8 shadow-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Link to="/" className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-6 h-6" />
            <h1 className="text-xl font-display font-bold">Submit Incident Report</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-12 px-4">
        <div className="card p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="label">Full Name</label>
                <input 
                  {...register('fullName', { required: 'Full name is required' })}
                  className={cn("input", errors.fullName && "border-red-500")}
                  placeholder="Juan Dela Cruz"
                />
                {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>}
              </div>
              <div>
                <label className="label">Contact Number</label>
                <input 
                  {...register('contactNumber', { required: 'Contact number is required' })}
                  className={cn("input", errors.contactNumber && "border-red-500")}
                  placeholder="09123456789"
                />
                {errors.contactNumber && <p className="text-xs text-red-500 mt-1">{errors.contactNumber.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="label">Home Address</label>
                <textarea 
                  {...register('address', { required: 'Address is required' })}
                  className={cn("input min-h-[80px]", errors.address && "border-red-500")}
                  placeholder="Unit #, Street, Barangay, City"
                />
                {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address.message}</p>}
              </div>
              <div>
                <label className="label">Incident Type</label>
                <select 
                  {...register('incidentType', { required: 'Please select an incident type' })}
                  className={cn("input min-h-[80px]", errors.incidentType && "border-red-500")}
                >
                  <option value="">Select Type</option>
                  <option value="Noise Complaint">Noise Complaint</option>
                  <option value="Theft/Robbery">Theft/Robbery</option>
                  <option value="Physical Altercation">Physical Altercation</option>
                  <option value="Vandalism">Vandalism</option>
                  <option value="Suspicious Activity">Suspicious Activity</option>
                  <option value="Public Nuisance">Public Nuisance</option>
                  <option value="Other">Other</option>
                </select>
                {errors.incidentType && <p className="text-xs text-red-500 mt-1">{errors.incidentType.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="label">Date & Time of Incident</label>
                <input 
                  type="datetime-local"
                  {...register('incidentDateTime', { required: 'Date and time is required' })}
                  className={cn("input", errors.incidentDateTime && "border-red-500")}
                />
                {errors.incidentDateTime && <p className="text-xs text-red-500 mt-1">{errors.incidentDateTime.message}</p>}
              </div>
              <div>
                <label className="label">Specific Location of Incident</label>
                <input 
                  {...register('location', { required: 'Location is required' })}
                  className={cn("input", errors.location && "border-red-500")}
                  placeholder="e.g. Near Basketball Court, Purok 4"
                />
                {errors.location && <p className="text-xs text-red-500 mt-1">{errors.location.message}</p>}
              </div>
            </div>

            <div>
              <label className="label">Description of Incident</label>
              <textarea 
                {...register('description', { required: 'Description is required' })}
                className={cn("input min-h-[120px]", errors.description && "border-red-500")}
                placeholder="Provide as much detail as possible..."
              />
              {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>}
            </div>

            <div>
              <label className="label">Evidence Photo (Optional)</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-lg hover:border-maroon-900 transition-colors cursor-pointer relative">
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-slate-400" />
                  <div className="flex text-sm text-slate-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-maroon-900 hover:text-maroon-800 focus-within:outline-none">
                      <span>Upload a file</span>
                      <input {...register('image')} type="file" className="sr-only" accept="image/*" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-slate-500">PNG, JPG, GIF up to 10MB</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn btn-primary w-full py-4 text-lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Submitting Report...
                  </>
                ) : (
                  'Submit Official Report'
                )}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

import { cn } from '../../lib/utils';

export default SubmitReport;
