"use client"

import type React from "react"

import { useEffect, useRef, useState, useLayoutEffect } from "react"
import { FileText, HardDrive, Music, Video, Code } from "lucide-react"

// Node types
type NodeType = "input" | "center" | "output"

// Node data structure
interface Node {
  id: string
  type: NodeType
  icon?: React.ReactNode
  x: number
  y: number
  radius: number
}

// Edge data structure
interface Edge {
  id: string
  source: string
  target: string
  animated: boolean
}

export function NetworkFlow() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [nodes, setNodes] = useState<Node[]>([])
  const [edges, setEdges] = useState<Edge[]>([])
  const [activeEdges, setActiveEdges] = useState<string[]>([])
  const [isInitialized, setIsInitialized] = useState(false)

  // Calculate and set dimensions - using useLayoutEffect for earlier execution
  useLayoutEffect(() => {
    const updateDimensions = () => {
      if (!containerRef.current) return

      const { width, height } = containerRef.current.getBoundingClientRect()

      if (width === 0 || height === 0) {
        // If dimensions are zero, try again after a short delay
        setTimeout(updateDimensions, 50)
        return
      }

      setDimensions({ width, height })
    }

    // Initial update
    updateDimensions()

    // Also set up resize listener
    window.addEventListener("resize", updateDimensions)

    return () => {
      window.removeEventListener("resize", updateDimensions)
    }
  }, [])

  // Initialize nodes and edges when dimensions are available
  useEffect(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return

    // Center coordinates
    const centerX = dimensions.width / 2
    const centerY = dimensions.height / 2

    // Scale factor based on screen width
    const scale = Math.min(1, dimensions.width / 768)
    const connectionLength = Math.max(80, 180 * scale)

    // Create nodes
    const newNodes: Node[] = [
      // Center node
      { id: "center", type: "center", x: centerX, y: centerY, radius: 40 * Math.max(0.7, scale) },

      // Input nodes (left side)
      {
        id: "input1",
        type: "input",
        icon: <FileText size={20} />,
        x: centerX - connectionLength,
        y: centerY - 120 * scale,
        radius: 24 * Math.max(0.7, scale),
      },
      {
        id: "input2",
        type: "input",
        icon: <HardDrive size={20} />,
        x: centerX - connectionLength,
        y: centerY - 40 * scale,
        radius: 24 * Math.max(0.7, scale),
      },
      {
        id: "input3",
        type: "input",
        icon: <Music size={20} />,
        x: centerX - connectionLength,
        y: centerY + 40 * scale,
        radius: 24 * Math.max(0.7, scale),
      },
      {
        id: "input4",
        type: "input",
        icon: <Video size={20} />,
        x: centerX - connectionLength,
        y: centerY + 120 * scale,
        radius: 24 * Math.max(0.7, scale),
      },

      // Output nodes (right side)
      {
        id: "output1",
        type: "output",
        icon: <Code size={20} />,
        x: centerX + connectionLength,
        y: centerY - 120 * scale,
        radius: 24 * Math.max(0.7, scale),
      },
      {
        id: "output2",
        type: "output",
        icon: <Code size={20} />,
        x: centerX + connectionLength,
        y: centerY - 40 * scale,
        radius: 24 * Math.max(0.7, scale),
      },
      {
        id: "output3",
        type: "output",
        icon: <Code size={20} />,
        x: centerX + connectionLength,
        y: centerY + 40 * scale,
        radius: 24 * Math.max(0.7, scale),
      },
      {
        id: "output4",
        type: "output",
        icon: <Code size={20} />,
        x: centerX + connectionLength,
        y: centerY + 120 * scale,
        radius: 24 * Math.max(0.7, scale),
      },
    ]

    setNodes(newNodes)

    // Create edges
    const newEdges: Edge[] = [
      { id: "e1-center", source: "input1", target: "center", animated: true },
      { id: "e2-center", source: "input2", target: "center", animated: true },
      { id: "e3-center", source: "input3", target: "center", animated: true },
      { id: "e4-center", source: "input4", target: "center", animated: true },
      { id: "center-o1", source: "center", target: "output1", animated: true },
      { id: "center-o2", source: "center", target: "output2", animated: true },
      { id: "center-o3", source: "center", target: "output3", animated: true },
      { id: "center-o4", source: "center", target: "output4", animated: true },
    ]

    setEdges(newEdges)
    setIsInitialized(true)
  }, [dimensions])

  // Animate random edges
  useEffect(() => {
    if (!isInitialized) return

    const animateRandomEdges = () => {
      // Get random input and output edges
      const inputEdgeIds = ["e1-center", "e2-center", "e3-center", "e4-center"]
      const outputEdgeIds = ["center-o1", "center-o2", "center-o3", "center-o4"]

      // Randomly select 1-2 input edges and 1-2 output edges
      const randomInputs = inputEdgeIds.sort(() => 0.5 - Math.random()).slice(0, 1 + Math.floor(Math.random() * 2))
      const randomOutputs = outputEdgeIds.sort(() => 0.5 - Math.random()).slice(0, 1 + Math.floor(Math.random() * 2))

      setActiveEdges([...randomInputs, ...randomOutputs])
    }

    // Initial animation
    animateRandomEdges()

    // Set interval for animation changes
    const interval = setInterval(animateRandomEdges, 3000)

    return () => clearInterval(interval)
  }, [isInitialized])

  // Helper function to get node by id
  const getNode = (id: string) => nodes.find((node) => node.id === id)

  // Helper function to calculate edge path with orthogonal routing
  const getEdgePath = (sourceId: string, targetId: string) => {
    const source = getNode(sourceId)
    const target = getNode(targetId)

    if (!source || !target) return ""

    // Calculate connection points at the edge of the circles
    let startX, startY, endX, endY

    // For input to center connections
    if (source.type === "input" && target.type === "center") {
      // Start at right edge of input node
      startX = source.x + source.radius
      startY = source.y

      // End at left edge of center node
      const angle = Math.atan2(target.y - source.y, target.x - source.x)
      endX = target.x - target.radius * Math.cos(angle)
      endY = target.y - target.radius * Math.sin(angle)

      // Create orthogonal path with one bend
      const bendX = source.x + (target.x - source.x) * 0.6

      return `M ${startX} ${startY} H ${bendX} L ${bendX} ${endY} L ${endX} ${endY}`
    }

    // For center to output connections
    if (source.type === "center" && target.type === "output") {
      // Start at right edge of center node
      const angle = Math.atan2(target.y - source.y, target.x - source.x)
      startX = source.x + source.radius * Math.cos(angle)
      startY = source.y + source.radius * Math.sin(angle)

      // End at left edge of output node
      endX = target.x - target.radius
      endY = target.y

      // Create orthogonal path with one bend
      const bendX = source.x + (target.x - source.x) * 0.4

      return `M ${startX} ${startY} H ${bendX} L ${bendX} ${endY} L ${endX} ${endY}`
    }

    return ""
  }

  // Helper function to calculate arrow position and direction
  const getArrowProps = (sourceId: string, targetId: string) => {
    const source = getNode(sourceId)
    const target = getNode(targetId)

    if (!source || !target) return null

    // For input to center connections
    if (source.type === "input" && target.type === "center") {
      const bendX = source.x + (target.x - source.x) * 0.6
      const angle = Math.atan2(target.y - source.y, target.x - source.x)
      const endX = target.x - target.radius * Math.cos(angle)
      const endY = target.y - target.radius * Math.sin(angle)

      // Arrow points to the left
      return {
        x: endX,
        y: endY,
        rotation: Math.atan2(0, -1) * (180 / Math.PI), // Point left
      }
    }

    // For center to output connections
    if (source.type === "center" && target.type === "output") {
      // Arrow points to the left
      return {
        x: target.x - target.radius,
        y: target.y,
        rotation: Math.atan2(0, -1) * (180 / Math.PI), // Point left
      }
    }

    return null
  }

  // Helper function to check if we're in dark mode
  const isDarkMode = () => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark")
    }
    return false
  }

  return (
    <div ref={containerRef} className="w-full h-full relative flex items-center justify-center">
      {/* SVG for edges - now with lower z-index for input edges */}
      <svg className="absolute inset-0 w-full h-full z-5 overflow-visible">
        {/* First render output edges (higher z-index) */}
        {edges
          .filter((edge) => edge.source === "center")
          .map((edge) => {
            const isActive = activeEdges.includes(edge.id)
            // Darker output color for light mode
            const color = isDarkMode() ? "#ff9650" : "#d26b20"

            const arrowProps = getArrowProps(edge.source, edge.target)

            return (
              <g key={edge.id} className="z-10">
                {/* Base edge */}
                <path
                  d={getEdgePath(edge.source, edge.target)}
                  stroke={color}
                  strokeWidth={2}
                  fill="none"
                  opacity={0.6}
                />

                {/* Animated edge overlay */}
                {edge.animated && (
                  <path
                    d={getEdgePath(edge.source, edge.target)}
                    stroke={color}
                    strokeWidth={isActive ? 3 : 2}
                    strokeDasharray="5,5"
                    fill="none"
                    opacity={isActive ? 1 : 0.8}
                    className={isActive ? "animate-dash-fast" : "animate-dash"}
                  />
                )}

                {/* Arrow marker */}
                {arrowProps && (
                  <polygon
                    transform={`translate(${arrowProps.x}, ${arrowProps.y}) rotate(${arrowProps.rotation})`}
                    points="0,0 -10,5 -10,-5"
                    fill={color}
                    opacity={isActive ? 1 : 0.8}
                  />
                )}
              </g>
            )
          })}
      </svg>

      {/* SVG for input edges - with lower z-index */}
      <svg className="absolute inset-0 w-full h-full z-0 overflow-visible">
        {/* Then render input edges (lower z-index) */}
        {edges
          .filter((edge) => edge.source !== "center")
          .map((edge) => {
            const isActive = activeEdges.includes(edge.id)
            // Darker input color for light mode
            const color = isDarkMode() ? "#3a8bff" : "#0055cc"

            const arrowProps = getArrowProps(edge.source, edge.target)

            return (
              <g key={edge.id}>
                {/* Base edge */}
                <path
                  d={getEdgePath(edge.source, edge.target)}
                  stroke={color}
                  strokeWidth={2}
                  fill="none"
                  opacity={0.6}
                />

                {/* Animated edge overlay */}
                {edge.animated && (
                  <path
                    d={getEdgePath(edge.source, edge.target)}
                    stroke={color}
                    strokeWidth={isActive ? 3 : 2}
                    strokeDasharray="5,5"
                    fill="none"
                    opacity={isActive ? 1 : 0.8}
                    className={isActive ? "animate-dash-fast" : "animate-dash"}
                  />
                )}

                {/* Arrow marker */}
                {arrowProps && (
                  <polygon
                    transform={`translate(${arrowProps.x}, ${arrowProps.y}) rotate(${arrowProps.rotation})`}
                    points="0,0 -10,5 -10,-5"
                    fill={color}
                    opacity={isActive ? 1 : 0.8}
                  />
                )}
              </g>
            )
          })}
      </svg>

      {/* Nodes */}
      {nodes.map((node) => (
        <div
          key={node.id}
          className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${
            node.type === "input" ? "z-10" : node.type === "center" ? "z-20" : "z-5"
          }`}
          style={{ left: `${node.x}px`, top: `${node.y}px` }}
        >
          {node.type === "center" ? (
            <div
              className="relative flex items-center justify-center rounded-full bg-slate-100 dark:bg-black border border-slate-300 dark:border-white/30 shadow-[0_0_20px_rgba(0,0,0,0.1)] dark:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              style={{
                width: `${node.radius * 2}px`,
                height: `${node.radius * 2}px`,
              }}
            >
              <div className="absolute inset-0 rounded-full animate-pulse-strong opacity-40 border border-slate-300 dark:border-white/20"></div>
              <div className="absolute inset-0 rounded-full animate-pulse-slow opacity-30 border border-slate-300 dark:border-white/20"></div>
              <div className="text-slate-900 dark:text-white font-bold text-sm animate-pulse-text">MEEYA</div>
            </div>
          ) : node.type === "input" ? (
            <div
              className="flex items-center justify-center rounded-full bg-[#0a3b80] dark:bg-[#0c1e36] border border-[#3a8bff]/30 shadow-[0_0_15px_rgba(58,139,255,0.3)] dark:shadow-[0_0_15px_rgba(58,139,255,0.5)]"
              style={{
                width: `${node.radius * 2}px`,
                height: `${node.radius * 2}px`,
              }}
            >
              <div className="text-white">{node.icon}</div>
            </div>
          ) : (
            <div
              className="flex items-center justify-center rounded-full bg-[#8a3c0e] dark:bg-[#1e1207] border border-[#ff9650]/30 shadow-[0_0_15px_rgba(255,150,80,0.3)] dark:shadow-[0_0_15px_rgba(255,150,80,0.5)]"
              style={{
                width: `${node.radius * 2}px`,
                height: `${node.radius * 2}px`,
              }}
            >
              <div className="text-white">{node.icon}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

