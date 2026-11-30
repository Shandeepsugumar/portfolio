pipeline {
  agent {
    docker {
      image 'node:22-alpine'
    }
  }

  stages {
    stage ('checkout') {
      steps {
        checkout scm
        echo 'Repository Cloned Successfully'
      }
    }

    stage ('Frontend Dependencies') {
      steps {
        dir('Frontend') {
          sh 'npm install --cache "$WORKSPACE/.npm"'
        }
      }
    }

    stage ('Frontend Lint') {
      steps {
        dir ('Frontend') {
          sh 'npm run lint'
        }
      }
    }

    stage ('Frontend Build') {
      steps {
        dir ('Frontend') {
          sh 'npm run build'
        }
      }
    }

    stage ('Backend Dependencies') {
      steps {
        dir ('Backend') {
          sh 'npm install --cache "$WORKSPACE/.npm"'
        }
      }
    }

    stage ('Backend Syntax check') {
      steps {
        dir ('Backend') {
          sh 'node --check server.js'
        }
      }
    }

    stage ('Archive Build') {
      steps {
        archiveArtifacts artifacts: 'Frontend/dist/**',
                       fingerprint: true
      }
    }
  }

  post {
    success {
      echo 'portfolio CI pipeline Completed Successfully!'
    }
    failure {
      echo 'portfolio CI pipeline Failed!'
    }
    always {
      echo 'pipeline execution finished'
    }
  }
}
