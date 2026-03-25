<template>
  <form @submit="onSubmit" id="sign-in-form" :class="cn('grid gap-3', props.class)">
    <FormField name="email" v-slot="{ componentField }">
      <FormItem>
        <FormLabel>Email</FormLabel>
        <FormControl> <Input placeholder="name@example.com" v-bind="componentField" /></FormControl>
        <FormMessage />
      </FormItem>
    </FormField>
    <FormField name="password" v-slot="{ componentField }">
      <FormItem class="relative">
        <FormLabel>Password</FormLabel>
        <FormControl>
          <PasswordInput placeholder="********" v-bind="componentField" />
        </FormControl>
        <FormMessage />
        <router-link to="/forgot-password"
          class="absolute end-0 -top-0.5 text-sm font-medium text-muted-foreground hover:opacity-75">
          Forgot password?
        </router-link>
      </FormItem>
    </FormField>
    <Button class="mt-2" :disabled="isLoading">
      <component :is="isLoading ? 'Loader2' : 'LogIn'" class="animate-spin" />
      Sign in
    </Button>
    <div class="relative my-2">
      <div class="absolute inset-0 flex items-center">
        <span class="w-full border-t" />
      </div>
      <div class="relative flex justify-center text-xs uppercase">
        <span class="bg-background px-2 text-muted-foreground"> Or continue with </span>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-2">
      <Button variant="outline" type="button" :disabled="isLoading">
        <component :is="icons.IconGithub" class="h-4 w-4"></component>
        GitHub
      </Button>
      <Button variant="outline" type="button" :disabled="isLoading">
        <component :is="icons.IconGithub" class="h-4 w-4"></component>
        Facebook
      </Button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, type HTMLAttributes } from "vue";
import { z } from "zod";
import { toast } from "vue-sonner";
import icons from "@/assets/brand-icons";
import { useAuthStore } from "@/store/modules/auth-store";
import { sleep, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import PasswordInput from "@/components/PasswordInput.vue";
import { toTypedSchema } from "@vee-validate/zod";
import { useForm } from "vee-validate";
import { useRouter } from "vue-router";

const router = useRouter();
const formSchema = z.object({
  email: z.string().trim().nonempty("Field is required").email("Must be a valid email"),
  password: z.string().min(1, "Please enter your password").min(7, "Password must be at least 7 characters long"),
});

const props = defineProps<{
  class?: HTMLAttributes["class"];
  redirectTo?: string;
}>();

const isLoading = ref(false);
const { auth } = useAuthStore();
const setIsLoading = (value: boolean) => {
  isLoading.value = value;
};

const { handleSubmit, resetForm } = useForm({
  validationSchema: toTypedSchema(formSchema),
  initialValues: {
    email: "",
    password: "",
  },
});

const onSubmit = handleSubmit(async (data) => {
  console.log("Form submitted!", data);
  setIsLoading(true);
  toast.promise(sleep(2000), {
    loading: "Signing in...",
    success: () => {
      setIsLoading(false);

      // Mock successful authentication with expiry computed at success time
      const mockUser = {
        accountNo: "ACC001",
        email: data.email,
        role: ["user"],
        exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours from now
      };

      //// Set user and access token
      auth.setUser(mockUser);
      auth.setAccessToken("mock-access-token");

      // // Redirect to the stored location or default to dashboard
      const targetPath = props.redirectTo || "/";

      // navigate({ to: targetPath, replace: true })
      router.replace(targetPath);
      return `Welcome back, ${data.email}!`;
    },
    error: "Error",
  });
});
</script>
