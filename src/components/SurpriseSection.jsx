import { motion } from "framer-motion";

export default function SurpriseSection({ onFinish }) {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      <h2 className="text-4xl font-bold mb-6">
        🎂 Make a Wish, My Love 💕
      </h2>

      <p className="max-w-2xl text-lg mb-8">
        Every heartbeat of mine says I Love You 💕<br />
        Wishing you endless happiness, my love!
      </p>

      <button
        onClick={onFinish}
        className="mt-6 px-6 py-3 bg-purple-600 rounded-2xl shadow-lg hover:bg-purple-700 transition"
      >
        Next Surprise ➡️
      </button>
    </motion.div>
  );
}
