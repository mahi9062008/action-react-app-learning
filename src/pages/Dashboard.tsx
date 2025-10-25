import { motion } from 'framer-motion'
import {
    Activity,
    CheckCircle,
    Clock,
    GitBranch,
    Star,
    TrendingUp,
    Users,
    XCircle
} from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'

const statsData = [
  {
    title: "Total Workflows",
    value: "2,847",
    change: "+12.5%",
    icon: Activity,
    color: "text-blue-600"
  },
  {
    title: "Active Users",
    value: "1,429",
    change: "+8.2%",
    icon: Users,
    color: "text-green-600"
  },
  {
    title: "Successful Runs",
    value: "94.2%",
    change: "+2.1%",
    icon: CheckCircle,
    color: "text-emerald-600"
  },
  {
    title: "Avg. Runtime",
    value: "3.2m",
    change: "-15.3%",
    icon: Clock,
    color: "text-purple-600"
  }
]

const recentWorkflows = [
  {
    id: 1,
    name: "Frontend Build & Deploy",
    repo: "react-dashboard",
    status: "success",
    duration: "2m 34s",
    branch: "main",
    timestamp: "2 minutes ago"
  },
  {
    id: 2,
    name: "API Tests",
    repo: "backend-api",
    status: "failure",
    duration: "1m 12s",
    branch: "develop",
    timestamp: "8 minutes ago"
  },
  {
    id: 3,
    name: "Security Scan",
    repo: "mobile-app",
    status: "success",
    duration: "4m 56s",
    branch: "feature/auth",
    timestamp: "15 minutes ago"
  },
  {
    id: 4,
    name: "Deploy to Production",
    repo: "web-platform",
    status: "pending",
    duration: "Running...",
    branch: "release/v2.1",
    timestamp: "Just now"
  }
]

export default function Dashboard() {
  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-bold tracking-tight"
        >
          Dashboard
        </motion.h2>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <GitBranch className="h-4 w-4 mr-2" />
            View All Workflows
          </Button>
          <Button>
            <Star className="h-4 w-4 mr-2" />
            New Workflow
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">{stat.change}</span> from last month
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        {/* Recent Workflows */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Workflow Runs</CardTitle>
            <CardDescription>
              Latest activity across your repositories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentWorkflows.map((workflow, index) => (
                <motion.div
                  key={workflow.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {workflow.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {workflow.repo} • {workflow.branch}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        {workflow.duration}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {workflow.timestamp}
                      </p>
                    </div>
                    <div className="flex items-center">
                      {workflow.status === 'success' && (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      )}
                      {workflow.status === 'failure' && (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      {workflow.status === 'pending' && (
                        <Clock className="h-4 w-4 text-yellow-600 animate-pulse" />
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks and shortcuts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              <GitBranch className="h-4 w-4 mr-2" />
              Create New Workflow
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <TrendingUp className="h-4 w-4 mr-2" />
              View Analytics
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Manage Team
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Star className="h-4 w-4 mr-2" />
              Browse Marketplace
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
