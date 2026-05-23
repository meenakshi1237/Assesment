import { useState } from 'react';
import { formatCount } from '../../utils/postHelpers';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';

export default function ProfileHeader({
  user,
  isOwnProfile = false,
  isFollowing = false,
  onFollow,
  followLoading = false,
}) {
  const [activeTab, setActiveTab] = useState('created');

  return (
    <section className="mb-8 animate-fade-in">
      <div className="flex flex-col items-center gap-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 sm:flex-row sm:items-start sm:p-8">
        <Avatar
          src={user.avatar || `https://i.pravatar.cc/150?u=${user.username}`}
          alt={user.name}
          size="xl"
          className="ring-4 ring-brand/10"
        />

        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">{user.name}</h1>
          <p className="mt-1 text-sm text-gray-500">@{user.username}</p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm sm:justify-start">
            <span>
              <strong className="text-gray-900">{formatCount(user.followers || 0)}</strong>{' '}
              <span className="text-gray-500">followers</span>
            </span>
            <span>
              <strong className="text-gray-900">{formatCount(user.following || 0)}</strong>{' '}
              <span className="text-gray-500">following</span>
            </span>
            <span>
              <strong className="text-gray-900">{user.pinCount || 0}</strong>{' '}
              <span className="text-gray-500">pins</span>
            </span>
          </div>

          {!isOwnProfile && (
            <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
              <Button
                variant={isFollowing ? 'secondary' : 'primary'}
                size="sm"
                onClick={onFollow}
                disabled={followLoading}
              >
                {followLoading ? 'Please wait...' : isFollowing ? 'Following' : 'Follow'}
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2 border-b border-gray-200 pb-1 sm:justify-start">
        {['created', 'saved'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition-all duration-200 ${
              activeTab === tab
                ? 'bg-gray-900 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </section>
  );
}
