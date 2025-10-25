import { motion } from 'framer-motion'
import { Clock, Download, ExternalLink, Search, Star, User } from 'lucide-react'
import { useState } from 'react'
import { useDebounce } from '../hooks'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'

const mockActions = [
  {
    id: 1,
    name: "actions/checkout",
    description: "Check out a repository under $GITHUB_WORKSPACE",
    author: "GitHub",
    stars: 8542,
    downloads: 12450000,
    category: "Utilities" as const,
    tags: ["git", "checkout", "workflow"],
    version: "v4.1.1"
  },
  {
    id: 2,
    name: "actions/setup-node",
    description: "Set up a specific version of Node.js and add it to the PATH",
    author: "GitHub",
    stars: 3654,
    downloads: 8900000,
    category: "CI/CD" as const,
    tags: ["nodejs", "setup", "javascript"],
    version: "v4.0.2"
  },
  {
    id: 3,
    name: "docker/build-push-action",
    description: "Build and push Docker images with Buildx",
    author: "Docker",
    stars: 2890,
    downloads: 5600000,
    category: "Deployment" as const,
    tags: ["docker", "container", "build"],
    version: "v5.1.0"
  },
  {
    id: 4,
    name: "codecov/codecov-action",
    description: "Upload coverage reports to Codecov",
    author: "Codecov",
    stars: 1234,
    downloads: 3400000,
    category: "Testing" as const,
    tags: ["coverage", "testing", "analytics"],
    version: "v4.0.1"
  },
  {
    id: 5,
    name: "sonarsource/sonarqube-quality-gate-action",
    description: "Check the Quality Gate status from SonarQube",
    author: "SonarSource",
    stars: 567,
    downloads: 890000,
    category: "Security" as const,
    tags: ["security", "code-quality", "analysis"],
    version: "v1.3.0"
  }
]

const categories = ["All", "CI/CD", "Testing", "Security", "Deployment", "Utilities"]

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const debouncedSearch = useDebounce(searchQuery, 300)

  const filteredActions = mockActions.filter(action => {
    const matchesSearch = action.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                         action.description.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                         action.tags.some(tag => tag.toLowerCase().includes(debouncedSearch.toLowerCase()))

    const matchesCategory = selectedCategory === 'All' || action.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-bold tracking-tight"
        >
          GitHub Actions Marketplace
        </motion.h2>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search actions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Actions Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredActions.map((action, index) => (
          <motion.div
            key={action.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{action.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <User className="h-3 w-3" />
                      {action.author}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="h-4 w-4" />
                    {action.stars.toLocaleString()}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {action.description}
                </p>

                <div className="flex flex-wrap gap-1">
                  {action.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Download className="h-3 w-3" />
                    {(action.downloads / 1000000).toFixed(1)}M
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {action.version}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Star className="h-3 w-3 mr-1" />
                    Star
                  </Button>
                  <Button size="sm" className="flex-1">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Use Action
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredActions.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <Search className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">No actions found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search terms or filters.
          </p>
        </motion.div>
      )}
    </div>
  )
}
