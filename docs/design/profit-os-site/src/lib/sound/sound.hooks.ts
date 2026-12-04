// Silent stand-in for vision-ui's sound library: Button imports this hook,
// and this site plays no sounds.
export function useSoundEffect() {
  return (_name: string) => {}
}
