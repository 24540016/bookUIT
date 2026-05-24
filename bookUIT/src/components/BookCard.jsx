function BookCard({ title, author, image }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-4 w-60">
      <img
        src={image}
        alt={title}
        className="rounded-lg mb-3"
      />

      <h2 className="font-bold text-lg">
        {title}
      </h2>

      <p className="text-gray-500">
        {author}
      </p>
    </div>
  )
}

export default BookCard