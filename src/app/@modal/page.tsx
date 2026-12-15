/* The homepage's own entry in the pop-up slot. Without it the slot is left
   out of the homepage's router tree, and opening a policy from the homepage
   crashes the client router ("initialTree is not iterable"). */
export default function Page() {
  return null;
}
