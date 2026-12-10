<template>
  <Card class="demo-card-form">
    <CardHeader>
      <CardTitle>Login</CardTitle>
      <CardDescription>Enter your credentials to access your account</CardDescription>
    </CardHeader>
    <Form @submit.prevent="submit">
      <CardContent>
        <div class="demo-card-form-fields">
          <TextField name="email" type="email">
            <Label>Email</Label>
            <Input placeholder="email@example.com" variant="secondary" />
          </TextField>
          <TextField name="password" type="password">
            <Label>Password</Label>
            <Input placeholder="••••••••" variant="secondary" />
          </TextField>
        </div>
      </CardContent>
      <CardFooter class="demo-card-form-footer">
        <Button class="demo-card-full-button" type="submit">Sign In</Button>
        <Link class="text-sm" href="#">Forgot password?</Link>
      </CardFooter>
    </Form>
  </Card>
</template>

<script setup lang="ts">
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Form, Input, Label, Link, TextField } from '@rysinal/heroui-vue'

function submit() { window.alert('Form submitted successfully!') }
</script>

<style lang="less">
.demo-card-form {
  width: 28rem;
  max-width: 100%;
  text-align: left;
}

.demo-card-form-fields {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.demo-card-form-footer {
  margin-top: 1rem;
  flex-direction: column;
  align-items: stretch;
  gap: 0.5rem;
}

.demo-card-form-footer [data-slot="link"] {
  align-self: center;
  justify-content: center;
  text-align: center;
}

.demo-card-full-button {
  width: 100%;
}

</style>
