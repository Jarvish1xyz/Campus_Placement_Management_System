function LetterAvatar({
  name = "User",
  size = 90,
  textSize = "text-3xl"
}) {

  const initials = name
    .trim()
    .split(" ")
    .slice(0, 2)
    .map(word => word[0]?.toUpperCase())
    .join("");

  return (
    <div
      style={{
        width: size,
        height: size
      }}
      className={`
        rounded-full
        bg-gradient-to-br
        from-blue-600
        to-indigo-700
        flex
        items-center
        justify-center
        text-white
        font-black
        shadow-lg
        select-none
        ${textSize}
      `}
    >
      {initials}
    </div>
  );
}

export default LetterAvatar;