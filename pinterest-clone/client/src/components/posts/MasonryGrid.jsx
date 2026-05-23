import PinCard from './PinCard';

export default function MasonryGrid({ posts = [], onOpen, onLike, onSave }) {
  if (!posts.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-white py-16 text-center ring-1 ring-gray-100">
        <p className="text-lg font-semibold text-gray-800">No pins in this category</p>
        <p className="mt-1 text-sm text-gray-500">Try another category or create a new pin.</p>
      </div>
    );
  }

  return (
    <div className="columns-2 gap-4 sm:columns-3 md:columns-4 lg:columns-5 xl:gap-5">
      {posts.map((post, index) => (
        <PinCard
          key={post._id || post.id}
          post={post}
          onOpen={onOpen}
          onLike={onLike}
          onSave={onSave}
          eagerImage={index < 8}
        />
      ))}
    </div>
  );
}
