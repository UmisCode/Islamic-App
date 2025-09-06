// src/components/CreatePostTab.jsx

const CreatePostTab = ({
  title,
  setTitle,
  excerpt,
  setExcerpt,
  author,
  setAuthor,
  date,
  setDate,
  readTime,
  setReadTime,
  tags,
  setTags,
  imageFile,
  setImageFile,
  imageUrl,
  setImageUrl,
  loading,
  onSubmit
}) => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-green-800 mb-2">Create New Blog Post</h2>
      <p className="text-gray-600 mb-8">Write a new blog post for your community</p>

      <form onSubmit={onSubmit} className="bg-white p-8 rounded-2xl shadow-lg space-y-6">
        <input
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-xl"
          required
        />
        <textarea
          placeholder="Post Description / Excerpt"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          rows="3"
          className="w-full p-4 border border-gray-300 rounded-xl"
          required
        />
        <input
          placeholder="Author Name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-xl"
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-xl"
          required
        />
        <input
          placeholder="Read Time (e.g. 5 min read)"
          value={readTime}
          onChange={(e) => setReadTime(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-xl"
          required
        />
        <input
          placeholder="Tags (comma separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-xl"
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            setImageFile(e.target.files[0]);
            if (e.target.files[0]) {
              setImageUrl(URL.createObjectURL(e.target.files[0]));
            }
          }}
          className="w-full p-4 border border-gray-300 rounded-xl"
          required
        />
        {imageUrl && (
          <div className="mt-2">
            <img src={imageUrl} alt="Preview" className="h-32 object-cover rounded" />
          </div>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 disabled:opacity-70"
        >
          {loading ? 'Uploading...' : '✅ Publish Post'}
        </button>
      </form>
    </div>
  );
};

export default CreatePostTab;