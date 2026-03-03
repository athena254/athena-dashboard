import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { motion } from 'framer-motion'
import { ZoomIn, ZoomOut, Maximize2, RotateCcw, Search, Network } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useGraphStore } from '@/stores'

// Generate mock graph data
const generateGraph = () => {
  const nodes = [
    { id: '1', title: 'AI Agents', type: 'text', topic: 'AI', connectionCount: 12 },
    { id: '2', title: 'React', type: 'text', topic: 'Frontend', connectionCount: 8 },
    { id: '3', title: 'Automation', type: 'url', topic: 'AI', connectionCount: 6 },
    { id: '4', title: 'TypeScript', type: 'text', topic: 'Frontend', connectionCount: 7 },
    { id: '5', title: 'Claude API', type: 'url', topic: 'AI', connectionCount: 5 },
    { id: '6', title: 'Hooks', type: 'text', topic: 'Frontend', connectionCount: 4 },
    { id: '7', title: 'Prompt Engineering', type: 'text', topic: 'AI', connectionCount: 3 },
    { id: '8', title: 'Vercel', type: 'url', topic: 'DevOps', connectionCount: 3 },
    { id: '9', title: 'FastAPI', type: 'text', topic: 'Backend', connectionCount: 2 },
    { id: '10', title: 'PostgreSQL', type: 'text', topic: 'Backend', connectionCount: 2 },
  ]

  const edges = [
    { source: '1', target: '3', strength: 0.8, type: 'semantic' },
    { source: '1', target: '5', strength: 0.9, type: 'semantic' },
    { source: '1', target: '7', strength: 0.7, type: 'semantic' },
    { source: '2', target: '4', strength: 0.85, type: 'semantic' },
    { source: '2', target: '6', strength: 0.9, type: 'semantic' },
    { source: '4', target: '8', strength: 0.5, type: 'manual' },
    { source: '9', target: '10', strength: 0.6, type: 'semantic' },
    { source: '1', target: '2', strength: 0.4, type: 'temporal' },
  ]

  return { nodes, edges }
}

const topicColors: Record<string, string> = {
  AI: '#7B5CF0',
  Frontend: '#06B6D4',
  Backend: '#10B981',
  DevOps: '#F59E0B',
}

const typeShapes: Record<string, string> = {
  text: 'circle',
  url: 'diamond',
  file: 'hexagon',
  voice: 'star',
}

export function Graph() {
  const svgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { setGraph, hoveredNode, setHoveredNode } = useGraphStore()
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const { nodes, edges } = generateGraph()
    setGraph(nodes, edges)
  }, [])

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return

    const svg = d3.select(svgRef.current)
    const container = containerRef.current
    const width = container.clientWidth
    const height = container.clientHeight

    svg.attr('width', width).attr('height', height)
    svg.selectAll('*').remove()

    const { nodes, edges } = generateGraph()

    // Create zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4])
      .on('zoom', (event) => {
        g.attr('transform', event.transform)
      })

    svg.call(zoom)

    const g = svg.append('g')

    // Create simulation
    const simulation = d3.forceSimulation(nodes as d3.SimulationNodeDatum[])
      .force('link', d3.forceLink(edges).id((d: any) => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(40))

    // Draw edges
    const link = g.append('g')
      .selectAll('line')
      .data(edges)
      .join('line')
      .attr('stroke', (d) => d.type === 'semantic' ? '#7B5CF0' : d.type === 'manual' ? '#06B6D4' : '#F59E0B')
      .attr('stroke-opacity', 0.6)
      .attr('stroke-width', (d) => d.strength * 3)

    // Draw nodes
    const node = g.append('g')
      .selectAll('g')
      .data(nodes)
      .join('g')
      .call(d3.drag<SVGGElement, any>()
        .on('start', (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart()
          d.fx = d.x
          d.fy = d.y
        })
        .on('drag', (event, d) => {
          d.fx = event.x
          d.fy = event.y
        })
        .on('end', (event, d) => {
          if (!event.active) simulation.alphaTarget(0)
          d.fx = null
          d.fy = null
        })
      )

    // Node circles
    node.append('circle')
      .attr('r', (d) => 15 + d.connectionCount * 2)
      .attr('fill', (d) => topicColors[d.topic] || '#7B5CF0')
      .attr('stroke', '#0A0A0F')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')

    // Node labels
    node.append('text')
      .text((d) => d.title)
      .attr('text-anchor', 'middle')
      .attr('dy', (d) => 25 + d.connectionCount * 2)
      .attr('fill', '#8888AA')
      .attr('font-size', '11px')
      .attr('font-family', 'Inter, sans-serif')

    node.on('mouseenter', (event, d) => {
      setHoveredNode(d.id)
    }).on('mouseleave', () => {
      setHoveredNode(null)
    })

    // Update positions on tick
    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y)

      node.attr('transform', (d: any) => `translate(${d.x},${d.y})`)
    })

    return () => {
      simulation.stop()
    }
  }, [])

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-h1 text-text-primary">Knowledge Graph</h1>
          <p className="text-text-secondary mt-1">Explore connections in your brain.</p>
        </div>
      </div>

      <Card className="flex-1 overflow-hidden relative">
        {/* Controls */}
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search nodes..."
            icon={<Search className="w-4 h-4" />}
            className="w-48"
          />
        </div>

        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <Button variant="secondary" size="sm">
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="sm">
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="sm">
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="sm">
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 z-10 flex gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-violet" />
            <span className="text-text-muted">AI</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cyan" />
            <span className="text-text-muted">Frontend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-success" />
            <span className="text-text-muted">Backend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-warning" />
            <span className="text-text-muted">DevOps</span>
          </div>
        </div>

        {/* Graph Canvas */}
        <div ref={containerRef} className="w-full h-full bg-background">
          <svg ref={svgRef} className="w-full h-full" />
        </div>
      </Card>
    </div>
  )
}
