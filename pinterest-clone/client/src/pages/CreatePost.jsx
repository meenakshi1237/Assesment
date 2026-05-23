import { useRef, useState } from 'react';
import { FiImage, FiUploadCloud, FiX } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../api/postApi';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import { ROUTES } from '../constants/routes';
import { CATEGORIES } from '../utils/postHelpers';

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function CreatePost() {
  const [form, setForm] = useState({ title: '', description: '', category: 'Home' });
  const [preview, setPreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { id, value } = event.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const clearImage = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setImageFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      setError('Image must be under 5MB');
      event.target.value = '';
      return;
    }

    setError('');
    if (preview) URL.revokeObjectURL(preview);
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!imageFile) {
      setError('Please upload an image');
      return;
    }

    if (!form.title.trim()) {
      setError('Please add a title');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('title', form.title.trim());
      formData.append('description', form.description);
      formData.append('category', form.category);

      await createPost(formData);
      navigate(ROUTES.HOME);
    } catch (err) {
      const message = err.response?.data?.message || 'Could not create post';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative z-10 mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Create a Pin</h1>
      <p className="mt-1 text-sm text-gray-500">Share an idea with the community</p>

      <form className="mt-8 flex flex-col gap-6" onSubmit={handleSubmit} autoComplete="off">
        {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold text-gray-700">Image</p>
          <label
            htmlFor="pin-image"
            className="group relative flex min-h-[280px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-gray-200 bg-white transition-colors hover:border-brand/40 hover:bg-brand/[0.02]"
          >
            <input
              ref={fileInputRef}
              id="pin-image"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={handleImageChange}
            />

            {preview ? (
              <>
                <img src={preview} alt="Preview" className="h-full min-h-[280px] w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/40">
                  <p className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-gray-800 opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                    Click to change image
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Remove image"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    clearImage();
                  }}
                  className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-md transition hover:bg-white"
                >
                  <FiX size={18} />
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center px-4 py-8 text-center">
                <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <FiUploadCloud size={28} />
                </span>
                <p className="text-sm font-semibold text-gray-800">Click anywhere to upload an image</p>
                <p className="mt-1 text-xs text-gray-500">PNG or JPG, max 5MB</p>
              </div>
            )}
          </label>
        </div>

        <Input
          label="Title"
          id="title"
          name="pin-title"
          placeholder="Add a title"
          value={form.title}
          onChange={handleChange}
          autoComplete="off"
          autoFocusFix
          required
        />

        <Textarea
          label="Description"
          id="description"
          name="pin-description"
          placeholder="Tell everyone what your pin is about"
          rows={4}
          value={form.description}
          onChange={handleChange}
          autoComplete="off"
          autoFocusFix
        />

        <div className="relative flex flex-col gap-1.5 text-left">
          <label htmlFor="category" className="text-sm font-semibold text-gray-700">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="relative z-10 w-full cursor-pointer appearance-auto rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
          >
            {CATEGORIES.filter((cat) => cat !== 'All').map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <Button type="submit" className="w-full sm:w-auto" size="lg" disabled={loading}>
          <FiImage className="mr-2 inline" />
          {loading ? 'Publishing...' : 'Publish Pin'}
        </Button>
      </form>
    </div>
  );
}
