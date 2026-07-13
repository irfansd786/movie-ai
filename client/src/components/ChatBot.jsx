import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, X } from "lucide-react";
import ChatWindow from "./ChatWindow";
import "./ChatBot.css";

function ChatBot() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="chatbot-window"
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <ChatWindow closeChat={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="chatbot-button"
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        {open ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </>
  );
}

export default ChatBot;