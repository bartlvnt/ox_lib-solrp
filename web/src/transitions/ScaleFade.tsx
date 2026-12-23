import { AnimatePresence, motion } from "framer-motion";
import { calm, useStyle } from "../solrp/useStyle";

const ScaleFade: React.FC<{ visible: boolean; children: React.ReactNode; onExitComplete?: () => void }> = ({
  visible,
  children,
  onExitComplete,
}) => {
  const from = { opacity: 0, scale: useStyle() === "lebego" && calm() ? 1 : 0.95 }; // "Kevesebb mozgás" leaves only the fade
  return (
    <>
      <AnimatePresence onExitComplete={onExitComplete}>
        {visible && (
          <motion.div
            initial={from}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.2, ease: [0, 0, 0.2, 1] } }}
            exit={{ ...from, transition: { duration: 0.1, ease: [0.4, 0, 1, 1] } }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ScaleFade;
