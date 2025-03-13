"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"
import { settings } from "@/lib/settings"
import { sanitizeHtml } from "@/lib/utils"

interface AnnouncementBannerProps {
    // Optional props to override settings
    message?: string
    linkText?: string
    linkUrl?: string
    prefix?: string
    suffix?: string
    expiresAt?: string
}

export function AnnouncementBanner({ message, linkText, linkUrl, prefix, suffix, expiresAt }: AnnouncementBannerProps) {
    const [isVisible, setIsVisible] = useState(false)
    const { banner } = settings

    // Use props if provided, otherwise fall back to settings
    const bannerMessage = message || banner.message
    const bannerLinkText = linkText || banner.link?.text
    const bannerLinkUrl = linkUrl || banner.link?.url
    const bannerPrefix = prefix !== undefined ? prefix : banner.prefix
    const bannerSuffix = suffix !== undefined ? suffix : banner.suffix
    const bannerExpiresAt = expiresAt || banner.expiresAt

    // For server-side rendering safety
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)

        // Don't show banner if disabled in settings
        if (!banner.enabled) return

        // Check if banner has expired
        if (bannerExpiresAt) {
            const expirationDate = new Date(bannerExpiresAt)
            if (expirationDate < new Date()) {
                return // Banner has expired
            }
        }

        // Check if banner was previously dismissed in this session
        const isDismissed = sessionStorage.getItem("banner-dismissed") === "true"
        if (!isDismissed) {
            setIsVisible(true)
        }
    }, [banner.enabled, bannerExpiresAt])

    const dismissBanner = () => {
        setIsVisible(false)
        sessionStorage.setItem("banner-dismissed", "true")
    }

    if (!isVisible || !isMounted) return null

    // Sanitize HTML content
    const sanitizedMessage = isMounted ? sanitizeHtml(bannerMessage) : ""
    const sanitizedPrefix = bannerPrefix && isMounted ? sanitizeHtml(bannerPrefix) : ""
    const sanitizedSuffix = bannerSuffix && isMounted ? sanitizeHtml(bannerSuffix) : ""

    return (
        <div className="bg-white text-slate-900 py-2 px-4 relative">
            <div className="container flex items-center justify-center">
                <div className="text-sm font-medium text-center flex-1 flex flex-wrap justify-center items-center">
                    {/* Render message with HTML support */}
                    <span dangerouslySetInnerHTML={{ __html: sanitizedMessage }} />
                    {/* Space between message and prefix */} {/* Render prefix with HTML support */}
                    {bannerPrefix && <span dangerouslySetInnerHTML={{ __html: sanitizedPrefix }} />}
                    {/* Render link */}
                    {bannerLinkText && bannerLinkUrl && (
                        <a
                            href={bannerLinkUrl}
                            className="underline font-semibold hover:text-slate-700 transition-colors mx-1"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {bannerLinkText}
                        </a>
                    )}
                    {/* Render suffix with HTML support */}
                    {bannerSuffix && <span dangerouslySetInnerHTML={{ __html: sanitizedSuffix }} />}
                </div>
                <button
                    onClick={dismissBanner}
                    className="ml-2 p-1 rounded-full hover:bg-slate-100 transition-colors"
                    aria-label="Dismiss banner"
                >
                    <X className="h-4 w-4" />
                </button>
            </div>
        </div>
    )
}

