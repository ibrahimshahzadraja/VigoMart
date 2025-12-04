import { Star } from "lucide-react";

const colors = [
  "bg-red-500",
  "bg-blue-500",
  "bg-green-500",
  "bg-yellow-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-indigo-500",
  "bg-teal-500",
];

function getColorForUser(username) {
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % colors.length;
  return colors[index];
}

function Review({ review }) {
  const avatarColor = getColorForUser(review.users.username);

  return (
    <div className="bg-white shadow-sm rounded-lg p-4 mb-4">
      <div className="flex items-center gap-3 mb-2">
        <span className={`text-white rounded-full w-10 h-10 flex items-center justify-center font-bold ${avatarColor}`}>{review.users.username[0].toUpperCase()}</span>
        <div>
          <p className="font-medium text-gray-800">{review.users.username}</p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < review.stars ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-gray-700">{review.reviewText}</p>
    </div>
  );
}

export default Review;