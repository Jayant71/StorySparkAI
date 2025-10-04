export default function Avatar({ src, alt = "Avatar", size = 48 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        background: "#f3f3f3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : (
        // Default SVG avatar
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="24" cy="24" r="24" fill="#ff6c48" />
          <ellipse cx="24" cy="32" rx="12" ry="8" fill="#fff" />
          <circle cx="24" cy="20" r="8" fill="#fff" />
        </svg>
      )}
    </div>
  );
}
