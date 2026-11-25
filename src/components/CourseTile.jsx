
export default function CourseTile({
  title,
  instructor,
  image,
}) {
  return (
    <div className="flex min-h-[127px] items-center gap-6 rounded-xl border border-[#d8d8d8] bg-white p-[9px]">
      <img
        src={image}
        alt={title}
        className="h-[109px] w-[151px] shrink-0 rounded-[10px] object-cover"
      />

      <div className="min-w-0">
        <h2 className="mb-2 text-[23px] font-bold tracking-[-0.6px] text-[#102747]">
          {title}
        </h2>

        <p className="text-[17px] text-[#344256]">
          instructor: {instructor}
        </p>
      </div>
    </div>
  );
}
