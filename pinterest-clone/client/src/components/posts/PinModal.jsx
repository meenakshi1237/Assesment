import { FiHeart, FiX } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { getProfilePath } from '../../constants/routes';
import useAuth from '../../hooks/useAuth';
import { formatCount, getLikeCount, isLikedByUser, isSavedByUser } from '../../utils/postHelpers';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import PinImage from './PinImage';

export default function PinModal({ post, onClose, onLike, onSave, liking, saving }) {
  const { user, isAuthenticated } = useAuth();

  if (!post) return null;

  const liked = isLikedByUser(post, user?._id);
  const saved = isSavedByUser(post, user);
  const likeCount = getLikeCount(post);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl animate-fade-in md:flex-row">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow-md hover:bg-white"
        >
          <FiX size={20} />
        </button>

        <div className="max-h-[45vh] shrink-0 bg-gray-100 md:max-h-none md:w-1/2">
          <PinImage src={post.imageUrl} alt={post.title} eager className="h-full min-h-[280px]" />
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto p-6">
          <div className="mb-4 flex flex-wrap gap-2">
            <Button variant={liked ? 'secondary' : 'primary'} size="sm" onClick={onLike} disabled={liking}>
              <FiHeart className={`mr-1 inline ${liked ? 'fill-current' : ''}`} />
              {liked ? 'Liked' : 'Like'} · {formatCount(likeCount)}
            </Button>
            <Button variant={saved ? 'secondary' : 'outline'} size="sm" onClick={onSave} disabled={saving}>
              {saved ? 'Saved' : 'Save'}
            </Button>
          </div>

          {!isAuthenticated && (
            <p className="mb-4 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-800">
              Log in to like and save pins.
            </p>
          )}

          <h2 className="text-2xl font-bold text-gray-900">{post.title}</h2>
          {post.category && (
            <span className="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
              {post.category}
            </span>
          )}
          {post.description && <p className="mt-4 text-sm leading-relaxed text-gray-600">{post.description}</p>}

          <Link
            to={getProfilePath(post.author?.username)}
            onClick={onClose}
            className="mt-6 flex items-center gap-3 rounded-2xl bg-gray-50 p-3 transition hover:bg-gray-100"
          >
            <Avatar src={post.author?.avatar} alt={post.author?.name} size="md" />
            <div>
              <p className="font-semibold text-gray-900">{post.author?.name}</p>
              <p className="text-sm text-gray-500">@{post.author?.username}</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
