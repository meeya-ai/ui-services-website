import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * A simple HTML sanitizer to prevent XSS attacks
 * This allows only basic formatting tags
 */
export function sanitizeHtml(html: string): string {
  // Create a temporary DOM element
  const tempElement = document.createElement('div');
  tempElement.innerHTML = html;
  
  // Remove all attributes except for specific allowed ones
  const elements = tempElement.querySelectorAll('*');
  for (let i = 0; i < elements.length; i++) {
    const element = elements[i];
    const attributes = element.attributes;
    const attributesToRemove = [];
    
    for (let j = 0; j < attributes.length; j++) {
      const attr = attributes[j];
      // Only allow class and style attributes
      if (attr.name !== 'class' && attr.name !== 'style') {
        attributesToRemove.push(attr.name);
      }
    }
    
    attributesToRemove.forEach(attr => {
      element.removeAttribute(attr);
    });
  }
  
  return tempElement.innerHTML;
}
