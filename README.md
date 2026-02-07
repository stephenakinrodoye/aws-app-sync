# Building a Notes Application with AWS AppSync, AWS Amplify, DynamoDB, and Next.js
## Introduction
This project demonstrates the end-to-end development of a cloud‑backed web application using AWS AppSync, AWS Amplify, DynamoDB, and Next.js (App Router). The goal was to design, deploy, and integrate a GraphQL backend with a modern React-based frontend while following best practices for Amplify and serverless architectures.
The application allows users to create and view notes. Data is stored in DynamoDB and synchronized in real time using Amplify DataStore, which abstracts direct GraphQL interactions with AppSync.

## Project Objectives
Set up an AWS Amplify backend from scratch
Create a GraphQL API using AWS AppSync
Model and persist data using DynamoDB
Generate GraphQL and DataStore client code
Integrate Amplify correctly with a Next.js App Router frontend
Demonstrate create and read operations using Amplify DataStore
Understand common pitfalls (SSR, client configuration, auth)

## Technology Stack
### Frontend
Next.js (App Router)
React 18
TypeScript
### Backend / Cloud
AWS Amplify CLI
AWS AppSync (GraphQL API)
Amazon DynamoDB
AWS CloudFormation (via Amplify)
### Libraries
aws-amplify
@aws-amplify/datastore
@aws-amplify/ui-react

## System Architecture
Next.js Client (Browser)
        ↓
Amplify DataStore
        ↓
AWS AppSync (GraphQL)
        ↓
Amazon DynamoDB

## Key Design Choice:
Amplify DataStore is used instead of direct API.graphql calls to enable offline support, automatic sync, and simplified data access.
## Backend Implementation
Amplify Initialization
The project backend was initialized using amplify init
This command:
Created the amplify/ backend directory
Connected the local project to an AWS account
Prepared the project for cloud resource provisioning
GraphQL API Creation
A GraphQL API was added using:
amplify add api

Selected Options:
Service: GraphQL
Authorization: API Key (for learning/testing)
Schema template: Single object with fields

## 5.3 GraphQL Schema
The final schema used in the project:
input AMPLIFY {
  globalAuthRule: AuthRule = { allow: public } # FOR TESTING ONLY!
}

type Note @model {
  id: ID!
  title: String!
  content: String!
}

Explanation:
@model directive instructs Amplify to:
Create a DynamoDB table
Generate AppSync resolvers
Enable DataStore synchronization
Public access was enabled using an API key for development purposes only

## 5.4 Deployment
Backend resources were deployed using:
amplify push

This step provisioned:
AWS AppSync GraphQL API
DynamoDB table for Note
Required IAM roles and resolvers
Deployment completed successfully with all CloudFormation stacks in CREATE_COMPLETE state.

## 5.5 Code Generation
GraphQL Operations
amplify codegen

Generated:
src/graphql/queries.ts
src/graphql/mutations.ts
src/graphql/subscriptions.ts
src/API.ts
DataStore Models
amplify codegen models
Generated:
src/models/Note.ts
src/models/index.ts
These models are used directly by Amplify DataStore in the frontend.

## 10. Future Improvements
Replace API key authentication with Cognito
Add update and delete operations
Implement pagination and filtering
Add form validation and UI styling
Deploy frontend to AWS Amplify Hosting or Vercel

## 11. Conclusion
This project provides a practical, production‑aligned introduction to AWS AppSync and Amplify with a modern Next.js frontend. It highlights real-world concerns such as client/server boundaries, authentication tradeoffs, and cloud infrastructure automation.
The resulting application is small in scope but architecturally complete, mirroring patterns used in real enterprise and startup environments.
