import { DUMMY_POSTS } from '../constants/dummyData';

export const formatCount = (count) => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(count);
};

export const getLikeCount = (post) => {
  if (Array.isArray(post.likes)) {
    if (post.isDemo && typeof post.demoLikeBase === 'number') {
      return post.demoLikeBase + post.likes.length;
    }
    return post.likes.length;
  }
  return post.likes || 0;
};

export const isLikedByUser = (post, userId) => {
  if (!userId || !Array.isArray(post.likes)) return false;
  return post.likes.some((id) => id.toString() === userId.toString());
};

export const isSavedByUser = (post, user) => {
  if (!user?.savedPosts) return false;
  const postId = (post._id || post.id)?.toString();
  if (!postId) return false;
  return user.savedPosts.some((id) => id.toString() === postId);
};

export const normalizePost = (post) => {
  const author = post.author || {};
  return {
    ...post,
    author: {
      _id: author._id,
      username: author.username || 'user',
      name: author.name || author.username || 'User',
      avatar: author.avatar || `https://i.pravatar.cc/150?u=${author.username || 'user'}`,
    },
  };
};

export const CATEGORIES = ['All', 'Home', 'Food', 'Travel', 'Fashion', 'Art'];

export const mergeWithDefaultPosts = (apiPosts = []) => {
  const normalizedApi = apiPosts.map(normalizePost);
  const normalizedDummy = DUMMY_POSTS.map(normalizePost);

  if (normalizedApi.length === 0) {
    return normalizedDummy;
  }

  return [...normalizedDummy, ...normalizedApi];
};
