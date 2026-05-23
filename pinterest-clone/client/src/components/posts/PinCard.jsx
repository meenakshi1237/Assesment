import { FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { getProfilePath } from '../../constants/routes';
import useAuth from '../../hooks/useAuth';
import { formatCount, getLikeCount, isLikedByUser, isSavedByUser } from '../../utils/postHelpers';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import PinImage from './PinImage';

export default function PinCard({ post, onOpen, onLike, onSave, eagerImage = false }) {
  const { user } = useAuth();
  const liked = isLikedByUser(post, user?._id);
  const saved = isSavedByUser(post, user);
  const likeCount = getLikeCount(post);

  const handleLike = (event) => {
    event.stopPropagation();
    onLike?.(post);
  };

  const handleSave = (event) => {
    event.stopPropagation();
    onSave?.(post);
  };

  return (
    <article className="group relative mb-4 break-inside-avoid">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpen?.(post)}
        onKeyDown={(event) => event.key === 'Enter' && onOpen?.(post)}
        className="relative cursor-pointer overflow-hidden rounded-2xl bg-gray-200 shadow-sm ring-1 ring-black/5 transition-all duration-300 group-hover:shadow-xl group-hover:ring-black/10"
      >
        <PinImage src={post.imageUrl} alt={post.title} eager={eagerImage} />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/70 sm:from-black/10 sm:opacity-0 sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100" />

        <div className="absolute right-3 top-3 z-10 flex gap-2 sm:translate-y-1 sm:opacity-0 sm:transition-all sm:duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <Button variant={saved ? 'secondary' : 'save'} size="sm" className="shadow-lg" onClick={handleSave}>
            {saved ? 'Saved' : 'Save'}
          </Button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10 flex items-end justify-between p-3 sm:translate-y-2 sm:opacity-0 sm:transition-all sm:duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <div className="min-w-0 flex-1 pr-2">
            <p className="truncate text-sm font-semibold text-white drop-shadow">{post.title}</p>
            <Link
              to={getProfilePath(post.author?.username)}
              onClick={(event) => event.stopPropagation()}
              className="mt-0.5 flex items-center gap-1.5 text-xs text-white/90 transition hover:text-white"
            >
              <Avatar src={post.author?.avatar} alt={post.author?.name} size="sm" className="h-6 w-6 ring-1" />
              <span className="truncate">{post.author?.name}</span>
            </Link>
          </div>
          <button
            type="button"
            onClick={handleLike}
            className="flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-white/30"
          >
            <FiHeart className={liked ? 'fill-brand text-brand' : ''} />
            {formatCount(likeCount)}
          </button>
        </div>
      </div>
    </article>
  );
}
