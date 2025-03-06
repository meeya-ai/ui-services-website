"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export function PrivacyPolicy() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
        onClick={() => setIsOpen(true)}
      >
        Privacy Policy
      </button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto bg-white dark:bg-black border-slate-200 dark:border-zinc-800">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold mb-4">Privacy Policy</DialogTitle>
          </DialogHeader>
          <div className="text-sm space-y-4">
            <p className="text-slate-600 dark:text-slate-400">Effective Date: 03/04/2025</p>
            <p>
              This Privacy Policy explains how Meeya, Inc. ("we," "our," or "us") collects, uses, and protects your
              personal information when you use our website.
            </p>

            <h3 className="text-lg font-semibold mt-4">Information We Collect</h3>
            <p>When you use our website, we may collect:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <span className="font-medium">Personal Information:</span> Information you voluntarily provide, such as
                your name, email address, and contact details.
              </li>
              <li>
                <span className="font-medium">Behavioral Information:</span> Data about how you interact with our
                website, such as pages visited, duration of visits, links clicked, and other usage patterns.
              </li>
            </ul>

            <h3 className="text-lg font-semibold mt-4">Use of Analytics and Tracking</h3>
            <p>
              We use third-party analytics tools (such as Google Analytics) to understand user interactions with our
              website. These tools collect data like your IP address, browser type, operating system, and usage
              behavior. This helps us analyze website performance, enhance user experience, and improve our services.
            </p>

            <h3 className="text-lg font-semibold mt-4">Cookies</h3>
            <p>
              Our website uses cookies and similar technologies to enhance your browsing experience, gather analytics,
              and track user behavior. You can manage cookie preferences through your browser settings; however,
              disabling cookies may affect your user experience.
            </p>

            <h3 className="text-lg font-semibold mt-4">How We Use Your Information</h3>
            <p>We use collected information to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Improve and personalize user experience.</li>
              <li>Analyze trends and interactions.</li>
              <li>Maintain and enhance our website.</li>
              <li>Communicate with you if you request information or assistance.</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4">Sharing of Information</h3>
            <p>We do not sell your personal information. We may share your data:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>With third-party analytics providers to analyze website performance.</li>
              <li>If required by law or to protect our rights.</li>
            </ul>

            <h3 className="text-lg font-semibold mt-4">Security</h3>
            <p>
              We implement reasonable security measures to protect your data against unauthorized access, alteration,
              disclosure, or destruction.
            </p>

            <h3 className="text-lg font-semibold mt-4">Changes to This Policy</h3>
            <p>
              We may periodically update this policy. Any changes will be posted on this page with the revised effective
              date.
            </p>

            <h3 className="text-lg font-semibold mt-4">Contact Us</h3>
            <p>
              For questions about this Privacy Policy, please contact us at{" "}
              <a href="mailto:legal@meeya.ai" className="text-blue-600 dark:text-blue-400 hover:underline">
                legal@meeya.ai
              </a>
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

