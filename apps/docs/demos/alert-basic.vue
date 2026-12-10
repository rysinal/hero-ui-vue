<template>
  <div class="grid w-full max-w-xl gap-4">
    <Alert>
      <AlertIndicator />
      <AlertContent>
        <AlertTitle>New features available</AlertTitle>
        <AlertDescription>
          Check out our latest updates including dark mode support and improved accessibility
          features.
        </AlertDescription>
      </AlertContent>
    </Alert>

    <Alert status="accent">
      <AlertIndicator />
      <AlertContent>
        <AlertTitle>Update available</AlertTitle>
        <AlertDescription>
          A new version of the application is available. Please refresh to get the latest features
          and bug fixes.
        </AlertDescription>
        <Button class="mt-2 sm:hidden" size="sm" variant="primary">Refresh</Button>
      </AlertContent>
      <Button class="hidden sm:block" size="sm" variant="primary">Refresh</Button>
    </Alert>

    <Alert status="danger">
      <AlertIndicator />
      <AlertContent>
        <AlertTitle>Unable to connect to server</AlertTitle>
        <AlertDescription as="div">
          We're experiencing connection issues. Please try the following:
          <ul class="mt-2 list-inside list-disc space-y-1 text-sm">
            <li>Check your internet connection</li>
            <li>Refresh the page</li>
            <li>Clear your browser cache</li>
          </ul>
        </AlertDescription>
        <Button class="mt-2 sm:hidden" size="sm" variant="danger">Retry</Button>
      </AlertContent>
      <Button class="hidden sm:block" size="sm" variant="danger">Retry</Button>
    </Alert>

    <Alert status="success">
      <AlertIndicator />
      <AlertContent>
        <AlertTitle>Profile updated successfully</AlertTitle>
      </AlertContent>
      <CloseButton />
    </Alert>

    <Alert status="accent">
      <AlertIndicator>
        <Spinner size="sm" />
      </AlertIndicator>
      <AlertContent>
        <AlertTitle>Processing your request</AlertTitle>
        <AlertDescription>
          Please wait while we sync your data. This may take a few moments.
        </AlertDescription>
      </AlertContent>
    </Alert>

    <Alert status="warning">
      <AlertIndicator />
      <AlertContent>
        <AlertTitle>Scheduled maintenance</AlertTitle>
        <AlertDescription>
          Our services will be unavailable on Sunday, March 15th from 2:00 AM to 6:00 AM UTC
          for scheduled maintenance.
        </AlertDescription>
      </AlertContent>
    </Alert>
  </div>
</template>

<script setup>
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIndicator,
  AlertTitle,
  Button,
  CloseButton,
  Spinner,
} from '@rysinal/heroui-vue'
</script>
