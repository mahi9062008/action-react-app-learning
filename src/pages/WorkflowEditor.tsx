import { motion } from 'framer-motion'
import { Code, Download, FileText, Play } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'

export default function WorkflowEditor() {
  return (
    <div className="flex-1 space-y-6 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-bold tracking-tight"
        >
          Workflow Editor
        </motion.h2>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export YAML
          </Button>
          <Button>
            <Play className="h-4 w-4 mr-2" />
            Run Workflow
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              Visual Editor
            </CardTitle>
            <CardDescription>
              Build your workflow using drag-and-drop components
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 border-2 border-dashed border-muted-foreground/25 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Code className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">
                  Visual workflow editor coming soon
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              YAML Editor
            </CardTitle>
            <CardDescription>
              Edit your workflow configuration directly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 border border-input rounded-lg p-4 font-mono text-sm bg-muted/50">
              <pre className="text-muted-foreground">
{`name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v4
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '20'
    - run: npm ci
    - run: npm test
    - run: npm run build`}
              </pre>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
