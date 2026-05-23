import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toggleLike, toggleSave } from '../api/postApi';
import { ROUTES } from '../constants/routes';
import useAuth from '../hooks/useAuth';
import { normalizePost } from '../utils/postHelpers';

export default function usePostActions({ posts, setPosts, selectedPost, setSelectedPost }) {
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');

  const { isAuthenticated, user, setUser } = useAuth();
  const navigate = useNavigate();

  const updatePostInList = (updatedPost) => {
    const normalized = normalizePost(updatedPost);
    setPosts((prev) =>
      prev.map((post) =>
        (post._id || post.id) === (normalized._id || normalized.id) ? normalized : post,
      ),
    );
    if (selectedPost && setSelectedPost) {
      setSelectedPost(normalized);
    }
  };

  const updateDemoPost = (post, action) => {
    const postKey = (post._id || post.id)?.toString();
    const userId = user._id?.toString();

    const patch = (current) => {
      if ((current._id || current.id)?.toString() !== postKey) return current;

      if (action === 'like') {
        const baseLikes = typeof current.likes === 'number' ? current.likes : current.demoLikeBase || 0;
        const likes = Array.isArray(current.likes) ? [...current.likes] : [];
        const liked = likes.some((id) => id.toString() === userId);

        if (liked) {
          return {
            ...current,
            demoLikeBase: baseLikes,
            likes: likes.filter((id) => id.toString() !== userId),
          };
        }

        return {
          ...current,
          demoLikeBase: baseLikes,
          likes: [...likes, user._id],
        };
      }

      return current;
    };

    setPosts((prev) => prev.map(patch));
    if (selectedPost && setSelectedPost) {
      setSelectedPost((prev) => (prev ? patch(prev) : prev));
    }
  };

  const requireAuth = () => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
      return false;
    }
    return true;
  };

  const handleLike = async (post) => {
    if (!requireAuth()) return;

    if (post.isDemo) {
      updateDemoPost(post, 'like');
      return;
    }

    const postId = post._id || post.id;
    if (!postId || postId.length < 12) {
      setError('This pin cannot be liked. Only real posts from the app support likes.');
      return;
    }

    setActionLoading(true);
    setError('');

    try {
      const { data } = await toggleLike(postId);
      updatePostInList(data.post);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not like post');
    } finally {
      setActionLoading(false);
    }
  };

  const handleSave = async (post) => {
    if (!requireAuth()) return;

    if (post.isDemo) {
      setError('Demo pins are for preview only. Save real pins created in the app.');
      return;
    }

    const postId = post._id || post.id;
    if (!postId || postId.length < 12) {
      setError('This pin cannot be saved. Only real posts from the app support saves.');
      return;
    }

    setActionLoading(true);
    setError('');

    try {
      const { data } = await toggleSave(postId);
      setUser((prev) => ({ ...prev, savedPosts: data.savedPosts }));
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save post');
    } finally {
      setActionLoading(false);
    }
  };

  return { handleLike, handleSave, actionLoading, error, setError };
}
