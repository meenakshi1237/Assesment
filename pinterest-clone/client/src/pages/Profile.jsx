import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPosts } from '../api/postApi';
import { getUserProfile, toggleFollow } from '../api/userApi';
import MasonryGrid from '../components/posts/MasonryGrid';
import PinModal from '../components/posts/PinModal';
import ProfileHeader from '../components/profile/ProfileHeader';
import Loader from '../components/ui/Loader';
import { ROUTES } from '../constants/routes';
import useAuth from '../hooks/useAuth';
import usePostActions from '../hooks/usePostActions';
import { normalizePost } from '../utils/postHelpers';

export default function Profile() {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [followLoading, setFollowLoading] = useState(false);
  const [followError, setFollowError] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);

  const { user: currentUser, isAuthenticated, setUser } = useAuth();
  const navigate = useNavigate();

  const { handleLike, handleSave, actionLoading, error: postError } = usePostActions({
    posts,
    setPosts,
    selectedPost,
    setSelectedPost,
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [profileRes, postsRes] = await Promise.all([getUserProfile(username), getPosts()]);
        setProfile(profileRes.data);
        const userPosts = postsRes.data
          .filter((post) => post.author?.username === username)
          .map(normalizePost);
        setPosts(userPosts);
      } catch {
        setProfile(null);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [username]);

  const isOwnProfile = currentUser?.username === username;
  const isFollowing = currentUser?.following?.some(
    (id) => id.toString() === profile?._id?.toString(),
  );

  const handleFollow = async () => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
      return;
    }

    if (isOwnProfile) return;

    setFollowLoading(true);
    setFollowError('');

    try {
      const { data } = await toggleFollow(username);
      setUser((prev) => ({ ...prev, following: data.following }));
      setProfile((prev) => ({ ...prev, followers: data.followers }));
    } catch (err) {
      setFollowError(err.response?.data?.message || 'Could not follow user');
    } finally {
      setFollowLoading(false);
    }
  };

  if (loading) {
    return <Loader message="Loading profile..." />;
  }

  if (!profile) {
    return (
      <div className="rounded-2xl bg-white py-16 text-center ring-1 ring-gray-100">
        <p className="text-lg font-semibold text-gray-800">User not found</p>
      </div>
    );
  }

  return (
    <section>
      <ProfileHeader
        user={{ ...profile, pinCount: posts.length }}
        isOwnProfile={isOwnProfile}
        isFollowing={isFollowing}
        onFollow={handleFollow}
        followLoading={followLoading}
      />

      {(followError || postError) && (
        <p className="mb-4 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-600">
          {followError || postError}
        </p>
      )}

      <MasonryGrid
        posts={posts}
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
