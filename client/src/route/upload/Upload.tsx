import { Upload as UploadIcon } from 'lucide-react';
import { useUserStore } from '../../store/userStore';
import { useMutation } from '@tanstack/react-query';
import { uploadBlog } from '../../lib/api/uploadBlog';
import { toast } from 'sonner';

import { FormEvent, useState } from 'react';

const Upload = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const userName = useUserStore((state) => state.user?.name);

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      return uploadBlog(data);
    },
    onSuccess: () => {
      toast.success('Article published successfully!');
      setSelectedFile(null);
      document.querySelectorAll('input, textarea').forEach((el: any) => {
        if (el.type !== 'file') el.value = '';
      });
    },
    onError: (error: any) => {
      toast.error('Failed to publish article', {
        description: error.message || 'Please try again',
      });
    },
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const title = formData.get('title');
    const description = formData.get('description');

    if (!title || !description) {
      toast.warning('Fill all the required inputs');
      return;
    }

    formData.append('username', userName ?? '');

    mutation.mutate(formData);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  return (
    <div className='flex flex-col items-center p-6 pb-20'>
      <h5 className='text-gray-900 font-extrabold text-xl'>
        Create New Article
      </h5>
      <p className='text-gray-500 mb-6'>
        Share your knowledge with the community
      </p>

      <form
        onSubmit={handleSubmit}
        className='flex flex-col w-full max-w-4xl gap-4'
      >
        <div>
          <label
            htmlFor='title'
            className='block text-gray-900 font-semibold text-sm mb-2'
          >
            Article Title*
          </label>
          <input
            type='text'
            id='title'
            name='title'
            placeholder='Enter post title'
            className='w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-blue-500'
            required
          />
        </div>

        <div className='flex flex-row gap-4'>
          <div className='flex-1'>
            <label
              htmlFor='category'
              className='block text-gray-900 font-semibold text-sm mb-2'
            >
              Category*
            </label>
            <select
              id='category'
              name='category'
              className='w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-blue-500'
              required
            >
              <option value=''>Select category</option>
              <option value='technology'>Technology</option>
              <option value='travel'>Travel</option>
              <option value='food'>Food</option>
              <option value='lifestyle'>Lifestyle</option>
            </select>
          </div>
          <div className='flex-1'>
            <label
              htmlFor='author'
              className='block text-gray-900 font-semibold text-sm mb-2'
            >
              Author Name*
            </label>
            <input
              type='text'
              id='author'
              name='author'
              placeholder='Enter author name'
              className='w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-blue-500'
              required
            />
          </div>
        </div>

        <div>
          <label className='block text-gray-900 font-semibold text-sm mb-2'>
            Featured Image*
          </label>
          <label
            htmlFor='file-upload'
            className={`flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
              selectedFile
                ? 'border-green-500 bg-green-50'
                : 'border-gray-300 hover:border-blue-500 hover:bg-blue-50'
            }`}
          >
            <UploadIcon className='w-12 h-12 text-gray-400 mb-3' />
            {selectedFile ? (
              <p className='mb-2 text-sm text-green-600 font-semibold'>
                ✓ {selectedFile.name}
              </p>
            ) : (
              <>
                <p className='mb-2 text-sm text-gray-500'>
                  <span className='font-semibold'>Click to upload</span> or drag
                  and drop
                </p>
                <p className='text-xs text-gray-500'>
                  PNG, JPG, GIF up to 10MB
                </p>
              </>
            )}
            <input
              id='file-upload'
              name='image'
              type='file'
              className='hidden'
              accept='image/*'
              onChange={handleFileChange}
            />
          </label>
        </div>

        <div>
          <label
            htmlFor='description'
            className='block text-gray-900 font-semibold text-sm mb-2'
          >
            Description*
          </label>
          <textarea
            id='description'
            name='description'
            rows={4}
            placeholder='Brief description of your article'
            className='w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-blue-500 resize-none'
            required
          ></textarea>
        </div>

        <div>
          <label className='block text-gray-900 font-semibold text-sm mb-2'>
            Content*
          </label>
          <textarea
            id='content'
            name='content'
            rows={12}
            placeholder='Write your article content here...'
            className='w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-blue-500 resize-none'
            required
          ></textarea>
        </div>

        <div className='flex gap-4'>
          <button
            type='submit'
            className='bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors'
          >
            Publish Post
          </button>
          <button
            type='button'
            className='bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors'
          >
            Save Draft
          </button>
        </div>
      </form>
    </div>
  );
};

export default Upload;
