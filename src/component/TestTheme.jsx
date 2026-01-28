import { useDispatch, useSelector } from "react-redux";

export default function TestTheme() {
  const dark = useSelector((state) => state.theme.dark);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center
                    bg-white dark:bg-black
                    text-black dark:text-white
                    transition-colors duration-300">

      <h1 className="text-3xl font-bold mb-6">
        Tailwind Dark Mode Test
      </h1>

      <p className="mb-6">
        Current Mode: {dark ? "Dark" : "Light"}
      </p>

      <button
        onClick={() => dispatch({ type: "theme/toggleTheme" })}
        className="px-6 py-3 rounded-lg
                   bg-gray-900 text-white
                   dark:bg-yellow-400 dark:text-black
                   transition"
      >
        Toggle Theme
      </button>
    </div>
  );
}
