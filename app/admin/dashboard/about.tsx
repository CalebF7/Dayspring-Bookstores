'use client';

import { useState, useEffect, ChangeEvent } from 'react';
import { insforge, AboutContent, BOOK_COVERS_BUCKET, getStorageKeyFromUrl } from '@/lib/insforge';
import { Save, Upload, Edit3, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';
import ConfirmationModal from './confirmation-modal';
import Loader from '@/components/ui/Loader';

export default function AboutTab() {
 const [content, setContent] = useState<AboutContent>({
 id: 'main',
 imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800',
 caption: 'Your Journey Starts Here'
 });
 const [loading, setLoading] = useState(true);
 const [saving, setSaving] = useState(false);
 const [previewUrl, setPreviewUrl] = useState<string | null>(null);
 const [saveModalOpen, setSaveModalOpen] = useState(false);
 const [lastError, setLastError] = useState<string | null>(null);
 const [successMessage, setSuccessMessage] = useState<string | null>(null);
 const [originalImage, setOriginalImage] = useState<string | null>(null);

 useEffect(() => {
 fetchContent();
 }, []);

 async function fetchContent() {
 try {
 // We use a fixed ID 'main' for the about section content
 const { data, error } = await insforge.database.from('about_content').select('*').eq('id', 'main').single();

 console.log('Fetched about data:', data);
 console.log('Fetch error:', error);

 if (data) {
 // Robust check for property names (handle case sensitivity)
 const fetchedImage = (data as any).imageUrl || (data as any).imageurl || (data as any).image_url;
 const fetchedCaption = (data as any).caption;

 const newContent = {
 id: 'main',
 imageUrl: fetchedImage || 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800',
 caption: fetchedCaption || 'Your Journey Starts Here'
 };

 setContent(newContent);
 setPreviewUrl(newContent.imageUrl);
 setOriginalImage(newContent.imageUrl);
 }
 } catch (e) {
 console.error('Error fetching content:', e);
 } finally {
 setLoading(false);
 }
 }

 async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
 if (!e.target.files || e.target.files.length === 0) return;

 const file = e.target.files[0];

 // Create preview immediately
 setPreviewUrl(URL.createObjectURL(file));
 setSaving(true);
 setLastError(null);
 setSuccessMessage(null);

 try {
 // Compress and convert to Base64 to bypass size limits and broken storage
 const reader = new FileReader();
 reader.onload = (event) => {
 const img = new (window as any).Image();
 img.onload = () => {
 // Create canvas for resizing
 const canvas = document.createElement('canvas');
 const MAX_WIDTH = 800; // Professional web size
 let width = img.width;
 let height = img.height;

 if (width > MAX_WIDTH) {
 height *= MAX_WIDTH / width;
 width = MAX_WIDTH;
 }

 canvas.width = width;
 canvas.height = height;
 const ctx = canvas.getContext('2d');
 ctx?.drawImage(img, 0, 0, width, height);

 // Convert to compressed JPEG (0.7 quality is perfect for web)
 const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
 console.log('About image compressed and converted successfully');

 setContent(prev => ({ ...prev, imageUrl: compressedBase64 }));
 setPreviewUrl(compressedBase64);
 setSaving(false);
 };
 img.src = event.target?.result as string;
 };
 reader.onerror = () => {
 setLastError('Failed to process image file');
 setSaving(false);
 };
 reader.readAsDataURL(file);
 } catch (error: any) {
 console.error('About upload error:', error);
 setLastError(error.message || 'Failed to process image');
 setSaving(false);
 }
 }

 function promptSave() {
 setLastError(null);
 setSuccessMessage(null);
 setSaveModalOpen(true);
 }

 async function executeSave() {
 setSaving(true);
 setLastError(null);
 setSuccessMessage(null);
 try {
 console.log('Saving content:', content);

 // Upsert the content width ID 'main'
 const result = await insforge.database.from('about_content').upsert({
 id: 'main',
 imageUrl: content.imageUrl,
 caption: content.caption
 });

 if (result.error) {
 console.error('Supabase error:', result.error);
 throw result.error;
 }

 // Cleanup old image if it was replaced
 if (originalImage && originalImage !== content.imageUrl) {
 const key = getStorageKeyFromUrl(originalImage);
 if (key) {
 await insforge.storage.from(BOOK_COVERS_BUCKET).remove(key);
 }
 }

 // Update reference
 setOriginalImage(content.imageUrl);

 // Success
 setSaveModalOpen(false);
 setSuccessMessage('About section updated successfully.');
 // Reload context to ensure persistence
 fetchContent();
 } catch (error: any) {
 console.error('Save execution error:', error);

 let errorMessage = 'Unknown error occurred';

 if (error) {
 if (typeof error === 'string') {
 errorMessage = error;
 } else if (error.message) {
 errorMessage = error.message;
 } else if (error.error_description) {
 errorMessage = error.error_description;
 } else {
 // Try to coerce to string which works for Error objects and sometimes custom objects
 const stringified = String(error);
 if (stringified !== '[object Object]') {
 errorMessage = stringified;
 } else {
 // Last resort JSON stringify
 try {
 errorMessage = JSON.stringify(error);
 } catch (e) {
 errorMessage = 'Could not stringify error object';
 }
 }
 }
 }

 setLastError(errorMessage + (error?.code ? ` (Code: ${error.code})` : ''));
 } finally {
 setSaving(false);
 }
 }

 if (loading) return <div className="text-center py-20 text-white/20">Loading content...</div>;

 return (
 <div className="max-w-4xl mx-auto space-y-8">
 <div className="bg-white/5 border border-white/5 rounded-xl p-6">
 <div>
 <h3 className="text-xl font-light text-white mb-2">About Section Content</h3>
 <p className="text-sm text-gray-600 mb-6">Manage the image and caption displayed on the homepage About section.</p>
 </div>

 <div className="grid md:grid-cols-2 gap-8">
 {/* Image Uploader */}
 <div className="space-y-4">
 <label className="block text-sm font-medium text-gray-400 uppercase tracking-wider">Featured Image</label>
 <div className="relative aspect-square rounded-xl overflow-hidden bg-[#0B0B0C]/40 -2 -dashed border border-white/5 hover:border-[#F97316]/50 transition-colors group">
 {previewUrl ? (
 <Image
 src={previewUrl}
 alt="About Preview"
 fill
 className="object-cover"
 />
 ) : (
 <div className="absolute inset-0 flex items-center justify-center text-white/20">
 <ImageIcon size={40} />
 </div>
 )}

 <div className="absolute inset-0 bg-[#0B0B0C]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
 <label className="cursor-pointer bg-white text-black px-4 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-gray-200 transition-colors">
 <Upload size={16} />
 <span>Change Image</span>
 <input
 type="file"
 accept="image/*"
 className="hidden"
 onChange={handleImageUpload}
 />
 </label>
 </div>
 </div>
 <p className="text-xs text-white/30 text-center">Recommended size: 800x800px (Square)</p>
 </div>

 {/* Caption Editor */}
 <div className="space-y-6">
 <div className="space-y-2">
 <label className="block text-sm font-medium text-gray-400 uppercase tracking-wider">Caption Text</label>
 <div className="relative">
 <Edit3 className="absolute left-3 top-3 h-5 w-5 text-white/20" />
 <input
 type="text"
 value={content.caption}
 onChange={(e) => setContent(prev => ({ ...prev, caption: e.target.value }))}
 className="w-full bg-[#0B0B0C]/20 border border-white/5 rounded-lg py-3 pl-10 pr-4 text-white focus:border-[#F97316]/50 focus:outline-none transition-colors"
 placeholder="e.g. Your Journey Starts Here"
 />
 </div>
 <p className="text-xs text-white/30">This text appears in the floating card over the image.</p>
 </div>

 <div className="pt-4 border-t border border-white/5 space-y-4">
 {lastError && (
 <div className="p-3 bg-red-500/10 -red-500/20 rounded-lg text-red-200 text-xs font-mono break-all">
 Error: {lastError}
 </div>
 )}
 {successMessage && (
 <div className="p-3 bg-green-500/10 -green-500/20 rounded-lg text-green-200 text-xs font-medium">
 {successMessage}
 </div>
 )}
 <button
 onClick={promptSave}
 disabled={saving}
 className="w-full bg-[#F97316] hover:bg-[#EA580C] text-black font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
 >
 {saving ? <Loader size={18} className="text-black" /> : <Save size={18} />}
 <span>Save Changes</span>
 </button>
 </div>
 </div>
 </div>
 </div>

 <ConfirmationModal
 isOpen={saveModalOpen}
 onClose={() => setSaveModalOpen(false)}
 onConfirm={executeSave}
 title="Update About Section?"
 message="Are you sure you want to save these changes? This will immediately update the homepage content."
 confirmText={saving ? "Saving..." : "Save Changes"}
 loading={saving}
 isDanger={false}
 />
 </div>
 );
}
