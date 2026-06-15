// Utilitaire pour combiner des classes Tailwind conditionnellement
// Usage : className={cn("base-class", condition && "extra-class")}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}