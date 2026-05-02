import React, { useState } from 'react';
import axios from 'axios';
import { Upload, CheckCircle, Loader2, Image as ImageIcon } from 'lucide-react';

const AddItem = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await axios.post('http://localhost:3001/api/items/upload', formData);
      setResult(response.data);
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Check if backend and AI service are running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Report a Found Item</h1>
        <p className="text-gray-600">Upload a photo and our AI will automatically catalog it.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Upload Zone */}
        <div className="space-y-6">
          <div 
            className={`relative border-3 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center transition-all ${
              preview ? 'border-blue-200 bg-blue-50' : 'border-gray-100 bg-gray-50 hover:bg-gray-100'
            }`}
          >
            {preview ? (
              <img src={preview} alt="Preview" className="w-full h-64 object-contain rounded-xl mb-4" />
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Upload className="text-blue-600" />
                </div>
                <p className="font-bold text-gray-900">Click to upload</p>
                <p className="text-sm text-gray-500">or drag and drop</p>
              </div>
            )}
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              onChange={handleFileChange}
              accept="image/*"
            />
          </div>

          <button
            onClick={handleUpload}
            disabled={!file || loading}
            className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loading ? <Loader2 className="animate-spin" /> : <CheckCircle size={20} />}
            {loading ? 'Analyzing with AI...' : 'Confirm and Catalog'}
          </button>
        </div>

        {/* Results Sidebar */}
        <div className="bg-white border border-gray-100 rounded-3xl p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <ImageIcon className="text-blue-600" size={20} />
            AI Analysis
          </h2>

          {result ? (
            <div className="space-y-6">
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">Brand Identified</p>
                <p className="text-xl font-medium text-gray-900 capitalize">{result.brand}</p>
              </div>
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">Item Category</p>
                <p className="text-xl font-medium text-gray-900 capitalize">{result.itemModel}</p>
              </div>
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200">
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">Color & Description</p>
                <p className="text-gray-700 leading-relaxed">{result.description}</p>
              </div>
              <div className="pt-6 border-t border-gray-50 flex items-center gap-2 text-green-600 font-bold">
                <CheckCircle size={18} />
                Successfully Cataloged
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40 py-20">
              <Loader2 size={40} className="mb-4 text-gray-300" />
              <p>Upload a photo to see <br />AI analysis results.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddItem;
