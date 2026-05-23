import { useCallback, useEffect, useState } from 'react';
import { getPosts } from '../api/postApi';
import MasonryGrid from '../components/posts/MasonryGrid';
import PinModal from '../components/posts/PinModal';
import Loader from '../components/ui/Loader';
import usePostActions from '../hooks/usePostActions';
import { CATEGORIES, mergeWithDefaultPosts } from '../utils/postHelpers';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);

  const fetchPosts = useCallback(async () => {
    try {
      const { data } = await getPosts();
      setPosts(mergeWithDefaultPosts(data));
    } catch {
      setPosts(mergeWithDefaultPosts([]));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const { handleLike, handleSave, actionLoading, error } = usePostActions({
    posts,
    setPosts,
    selectedPost,
    setSelectedPost,
  });

  const filteredPosts =
    activeCategory === 'All'
      ? posts
      : posts.filter((post) => (post.category || 'Home') === activeCategory);

  if (loading) {
    return <Loader message="Loading pins..." />;
  }

  return (
    <section className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Explore</h1>
        <p className="mt-1 text-sm text-gray-500">Discover ideas picked for you</p>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
              activeCategory === category
                ? 'bg-gray-900 text-white'
                : 'bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {error && (
        <p className="mb-4 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-600">{error}</p>
      )}

      <MasonryGrid
        posts={filteredPosts}
        onOpen={setSelectedPost}
        onLike={handleLike}
        onSave={handleSave}
      />

      {selectedPost && (
        <PinModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          onLike={() => handleLike(selectedPost)}
          onSave={() => handleSave(selectedPost)}
          liking={actionLoading}
          saving={actionLoading}
        />
      )}
    </section>
  );
}
