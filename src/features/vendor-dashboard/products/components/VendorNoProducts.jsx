import { motion } from "framer-motion";
import { PackagePlus, Sparkles } from "lucide-react";

const VendorNoProducts = ({ onAddProduct }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col items-center justify-center text-center py-24 px-6"
    >
      {/* Icon Container */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center shadow-inner">
          <PackagePlus size={42} className="text-gray-500" />
        </div>

        {/* Floating Sparkle */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow"
        >
          <Sparkles size={16} className="text-yellow-500" />
        </motion.div>
      </div>

      {/* Heading */}
      <h2 className="text-2xl font-bold text-gray-900">Your store is empty</h2>

      {/* Description */}
      <p className="text-gray-500 mt-3 max-w-lg leading-relaxed">
        You haven’t added any products yet. Add your first product to start
        selling and make your store visible to customers.
      </p>

      {/* CTA */}
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={onAddProduct}
        className="mt-8 inline-flex items-center gap-3 px-7 py-3.5 bg-[var(--color-primary)] text-white text-sm font-medium rounded-2xl shadow-lg hover:bg-[var(--color-primary-dark)] transition"
      >
        <PackagePlus size={18} />
        Add your first product
      </motion.button>

      {/* Helper Text */}
      <p className="text-xs text-gray-400 mt-4">
        It only takes a few seconds ✨
      </p>
    </motion.div>
  );
};

export default VendorNoProducts;
