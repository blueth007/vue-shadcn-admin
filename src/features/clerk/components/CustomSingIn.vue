<template>
    <div data-clerk-component="SignIn" style="" class="cl-rootBox cl-signIn-root fit-content">
        <div
            class="cl-cardBox relative flex flex-col items-stretch justify-start w-100 max-[calc(-2.5rem + 100vw)] border color-[#212126] shadow-xl/20 rounded-xl">
            <div class="cl-card relative flex flex-col items-stretch text-center gap-8 z-10 border px-10 py-8">
                <div class="cl-header flex flex-col items-center justify-start gap-6">
                    <div class="flex flex-col gap-1 text-[17px] font-bold">
                        <h1 class="cl-headerTitle text-[#212126] line-height-[1.4]"
                            data-localization-key="signIn.start.title">
                            Sign in to Shadcn-Admin
                        </h1>
                        <p class="cl-headerSubtitle text-[13px] font-normal text-[#9f9fa5]"
                            data-localization-key="signIn.start.subtitle" data-variant="body" data-color="secondary">
                            Welcome back! Please sign in to continue
                        </p>
                    </div>
                </div>
                <div class="cl-main flex flex-col gap-6 items-stretch justify-start">
                    <div class="cl-socialButtonsRoot">
                        <div class="cl-socialButtons flex items-center gap-2 text-[13px] weight-500 text-[#9f9fa5]">
                            <button
                                class="cl-socialButtonsBlockButton cl-button border rounded-sm flex items-center flex-1 gap-1 px-3 py-1.5"
                                data-variant="outline" data-color="primary">
                                <span class="flex gap-3 w-full items-center justify-center">
                                    <span class="flex items-center justify-center">
                                        <img crossorigin="anonymous" srcset="
                        https://img.clerk.com/static/github.svg?width=80  1x,
                        https://img.clerk.com/static/github.svg?width=160 2x
                      " src="https://img.clerk.com/static/github.svg?width=160"
                                            class="cl-socialButtonsProviderIcon cl-providerIcon cl-socialButtonsProviderIcon__github cl-providerIcon__github size-4"
                                            alt="Sign in with GitHub" />
                                    </span>
                                    <span
                                        class="cl-socialButtonsBlockButtonText cl-socialButtonsBlockButtonText__github"
                                        data-localization-key="socialButtonsBlockButtonManyInView"
                                        data-variant="buttonLarge" data-color="inherit">
                                        GitHub
                                    </span>
                                </span>
                            </button>
                            <button
                                class="cl-socialButtonsBlockButton cl-button border rounded-sm flex items-center flex-1 gap-1 px-3 py-1.5"
                                data-variant="outline" data-color="primary">
                                <span class="flex gap-3 w-full justify-center items-center">
                                    <span class="flex items-center justify-center">
                                        <img crossorigin="anonymous" srcset="
                        https://img.clerk.com/static/google.svg?width=80  1x,
                        https://img.clerk.com/static/google.svg?width=160 2x
                      " src="https://img.clerk.com/static/google.svg?width=160"
                                            class="cl-socialButtonsProviderIcon cl-providerIcon cl-socialButtonsProviderIcon__google cl-providerIcon__google size-4"
                                            alt="Sign in with Google" />
                                    </span>
                                    <span
                                        class="cl-socialButtonsBlockButtonText cl-socialButtonsBlockButtonText__google"
                                        data-localization-key="socialButtonsBlockButtonManyInView"
                                        data-variant="buttonLarge" data-color="inherit">
                                        Google
                                    </span>
                                </span>
                            </button>
                        </div>
                    </div>
                    <div class="cl-dividerRow flex flex-row items-center text-sm text-[#9f9fb5]">
                        <div class="cl-dividerLine flex-1 h-px bg-gray-200"></div>
                        <p class="cl-dividerText mx-4" data-localization-key="dividerText" data-variant="body"
                            data-color="secondary">
                            or
                        </p>
                        <div class="cl-dividerLine flex-1 h-px bg-gray-200"></div>
                    </div>
                    <form class="cl-form flex flex-col gap-8">
                        <button type="submit" aria-hidden="true"
                            style="visibility: hidden; position: absolute"></button>
                        <div class="flex flex-col items-stretch justify-start gap-8">
                            <div class="cl-formFieldRow cl-formFieldRow__identifier">
                                <div class="cl-formField cl-formField__identifier">
                                    <div class="flex flex-col gap-2">
                                        <div class="cl-formFieldLabelRow cl-formFieldLabelRow__identifier">
                                            <label
                                                class="cl-formFieldLabel cl-formFieldLabel__identifier-field cl-required text-[13px] flex items-start"
                                                data-localization-key="formFieldLabel__emailAddress"
                                                for="identifier-field">
                                                Email address
                                            </label>
                                        </div>
                                        <input :value="initialValues.email"
                                            class="cl-formFieldInput cl-input cl-formFieldInput__identifier cl-input__identifier cl-required py-1.5 px-3 outline-transparent outline-2 outline-offset-2 border rounded-md leading-[1.3] text-[13px] font-normal focus-within:shadow-[0_0_0_2px_rgba(0,0,0,0.25)]"
                                            id="identifier-field" name="identifier"
                                            placeholder="Enter your email address" type="text"
                                            pattern="^.*@[a-zA-Z0-9\-]+\.[a-zA-Z0-9\-\.]+$" inputmode="email"
                                            title="Example format: name@example.com" required aria-invalid="false"
                                            aria-required="true" aria-disabled="false" data-feedback="info"
                                            data-variant="default" />
                                    </div>
                                    <span aria-live="polite" aria-atomic="true" class=""></span>
                                    <div class="" style="height: 0px; position: relative"></div>
                                </div>
                            </div>
                            <div class="cl-formFieldRow cl-formFieldRow__password hidden">
                                <div class="cl-formField cl-formField__password flex flex-col">
                                    <div class="flex flex-col">
                                        <div class="cl-formFieldLabelRow cl-formFieldLabelRow__password">
                                            <label
                                                class="cl-formFieldLabel cl-formFieldLabel__password-field text-[13px] flex items-start"
                                                data-localization-key="formFieldLabel__password" for="password-field">
                                                Password
                                            </label>
                                        </div>
                                        <div class="cl-formFieldInputGroup">
                                            <input
                                                class="cl-formFieldInput cl-input cl-formFieldInput__password cl-input__password w-full py-1.5 px-3 outline-transparent outline-2 outline-offset-2 border rounded-md leading-[1.3] text-[13px] font-normal focus-within:shadow-[0_0_0_2px_rgba(0,0,0,0.25)]"
                                                name="password" placeholder="Enter your password" tabindex="-1"
                                                type="password" id="password-field" aria-invalid="false"
                                                aria-required="false" aria-disabled="false" data-feedback="info"
                                                data-variant="default" value="" />
                                            <button class="cl-formFieldInputShowPasswordButton cl-button"
                                                aria-label="Show password" tabindex="-1" data-variant="ghost"
                                                data-color="primary">
                                                <svg fill="currentColor" xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 16 16" class="cl-formFieldInputShowPasswordIcon">
                                                    <path
                                                        d="M8 9.607c.421 0 .825-.17 1.123-.47a1.617 1.617 0 0 0 0-2.273 1.578 1.578 0 0 0-2.246 0 1.617 1.617 0 0 0 0 2.272c.298.302.702.471 1.123.471Z">
                                                    </path>
                                                    <path fill-rule="evenodd" clip-rule="evenodd"
                                                        d="M2.07 8.38a1.073 1.073 0 0 1 0-.763 6.42 6.42 0 0 1 2.334-2.99A6.302 6.302 0 0 1 8 3.5c2.704 0 5.014 1.71 5.93 4.12.094.246.093.518 0 .763a6.418 6.418 0 0 1-2.334 2.99A6.301 6.301 0 0 1 8 12.5c-2.704 0-5.013-1.71-5.93-4.12ZM10.54 8c0 .682-.267 1.336-.743 1.818A2.526 2.526 0 0 1 8 10.571c-.674 0-1.32-.27-1.796-.753A2.587 2.587 0 0 1 5.459 8c0-.682.268-1.336.745-1.818A2.525 2.525 0 0 1 8 5.429c.674 0 1.32.27 1.797.753.476.482.744 1.136.744 1.818Z">
                                                    </path>
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <span aria-live="polite" aria-atomic="true" class=""></span>
                                    <div class="" style="height: 0px; position: relative"></div>
                                </div>
                            </div>
                        </div>
                        <div class="flex flex-col items-stretch justify-start">
                            <div id="clerk-captcha" data-cl-theme="auto" data-cl-size="normal" data-cl-language="en-us"
                                class="" style="
                  display: block;
                  align-self: center;
                  max-height: 0px;
                  min-height: unset;
                  margin-bottom: unset;
                "></div>
                            <button
                                class="cl-formButtonPrimary cl-button relative w-full bg-[#2f3037] p-[6px_12px] cursor-pointer outline-none text-white rounded-md text-[13px]"
                                data-localization-key="formButtonPrimary" data-variant="solid" data-color="primary">
                                <span class="flex flex-row items-center justify-center">
                                    Continue
                                    <svg class="cl-buttonArrowIcon size-2.5 ml-2">
                                        <path fill="currentColor" stroke="currentColor" stroke-linecap="round"
                                            stroke-linejoin="round" stroke-width="1.5" d="m7.25 5-3.5-2.25v4.5L7.25 5Z">
                                        </path>
                                    </svg>
                                </span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <div class="cl-footer flex flex-col items-center justify-center bg-[#f7f7f7] text-sm">
                <div
                    class="cl-footerAction cl-footerAction__signIn flex flex-row gap-1 items-center justify-center px-8 py-4">
                    <span class="cl-footerActionText weight-400 text-[#9f9fa5]"
                        data-localization-key="signIn.start.actionText" data-variant="body" data-color="secondary">
                        Don’t have an account?
                    </span>
                    <a class="cl-footerActionLink" data-localization-key="signIn.start.actionLink"
                        href="https://shadcn-admin.netlify.app/clerk/sign-up">
                        Sign up
                    </a>
                </div>
                <div class="px-8 py-4">
                    <div class=""></div>
                    <div class="flex flex-col gap-2">
                        <div class="">
                            <div class="flex flex-row items-center justify-center">
                                <p class="text-[#9f9fa5]" data-variant="buttonSmall" data-color="inherit">
                                    Secured by
                                </p>
                                <a aria-label="Clerk logo" class="" href="https://go.clerk.com/components"
                                    target="_blank" rel="noopener noreferrer">
                                    <svg fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 14"
                                        class="w-12 h-3.5">
                                        <ellipse cx="7.889" cy="7" rx="2.187" ry="2.188" fill="currentColor"></ellipse>
                                        <path
                                            d="M11.83 12.18a.415.415 0 0 1-.05.64A6.967 6.967 0 0 1 7.888 14a6.967 6.967 0 0 1-3.891-1.18.415.415 0 0 1-.051-.64l1.598-1.6a.473.473 0 0 1 .55-.074 3.92 3.92 0 0 0 1.794.431 3.92 3.92 0 0 0 1.792-.43.473.473 0 0 1 .551.074l1.599 1.598Z"
                                            fill="currentColor"></path>
                                        <path opacity="0.5"
                                            d="M11.78 1.18a.415.415 0 0 1 .05.64l-1.598 1.6a.473.473 0 0 1-.55.073 3.937 3.937 0 0 0-5.3 5.3.473.473 0 0 1-.074.55L2.71 10.942a.415.415 0 0 1-.641-.051 7 7 0 0 1 9.71-9.71Z"
                                            fill="currentColor"></path>
                                        <path fill-rule="evenodd" clip-rule="evenodd"
                                            d="M23.748 1.422c0-.06.05-.11.11-.11h1.64c.06 0 .11.05.11.11v11.156a.11.11 0 0 1-.11.11h-1.64a.11.11 0 0 1-.11-.11V1.422Zm-2.315 8.9a.112.112 0 0 0-.15.004 2.88 2.88 0 0 1-.884.569c-.36.148-.747.222-1.137.219-.33.01-.658-.047-.965-.166a2.422 2.422 0 0 1-.817-.527c-.424-.432-.668-1.05-.668-1.785 0-1.473.98-2.48 2.45-2.48.394-.005.785.074 1.144.234.325.144.617.35.86.607.04.044.11.049.155.01l1.108-.959a.107.107 0 0 0 .01-.152c-.832-.93-2.138-1.412-3.379-1.412-2.499 0-4.27 1.686-4.27 4.166 0 1.227.44 2.26 1.182 2.99.743.728 1.801 1.157 3.022 1.157 1.53 0 2.763-.587 3.485-1.34a.107.107 0 0 0-.009-.155l-1.137-.98Zm13.212-1.14a.108.108 0 0 1-.107.096H28.79a.106.106 0 0 0-.104.132c.286 1.06 1.138 1.701 2.302 1.701a2.59 2.59 0 0 0 1.136-.236 2.55 2.55 0 0 0 .862-.645.08.08 0 0 1 .112-.01l1.155 1.006c.044.039.05.105.013.15-.698.823-1.828 1.42-3.38 1.42-2.386 0-4.185-1.651-4.185-4.162 0-1.232.424-2.264 1.13-2.994.373-.375.82-.67 1.314-.87a3.968 3.968 0 0 1 1.557-.285c2.419 0 3.983 1.701 3.983 4.05a6.737 6.737 0 0 1-.04.647Zm-5.924-1.524a.104.104 0 0 0 .103.133h3.821c.07 0 .123-.066.103-.134-.26-.901-.921-1.503-1.947-1.503a2.13 2.13 0 0 0-.88.16 2.1 2.1 0 0 0-.733.507 2.242 2.242 0 0 0-.467.837Zm11.651-3.172c.061-.001.11.048.11.109v1.837a.11.11 0 0 1-.117.109 7.17 7.17 0 0 0-.455-.024c-1.43 0-2.27 1.007-2.27 2.329v3.732a.11.11 0 0 1-.11.11h-1.64a.11.11 0 0 1-.11-.11v-7.87c0-.06.049-.109.11-.109h1.64c.06 0 .11.05.11.11v1.104a.011.011 0 0 0 .02.007c.64-.857 1.587-1.333 2.587-1.333l.125-.001Zm4.444 4.81a.035.035 0 0 1 .056.006l2.075 3.334a.11.11 0 0 0 .093.052h1.865a.11.11 0 0 0 .093-.168L46.152 7.93a.11.11 0 0 1 .012-.131l2.742-3.026a.11.11 0 0 0-.081-.183h-1.946a.11.11 0 0 0-.08.036l-3.173 3.458a.11.11 0 0 1-.19-.074V1.422a.11.11 0 0 0-.11-.11h-1.64a.11.11 0 0 0-.11.11v11.156c0 .06.05.11.11.11h1.64a.11.11 0 0 0 .11-.11v-1.755a.11.11 0 0 1 .03-.075l1.35-1.452Z"
                                            fill="currentColor"></path>
                                    </svg>
                                </a>
                            </div>
                        </div>
                        <p class="text-[#F36B16]" data-variant="body" data-color="inherit">
                            Development mode
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps({
    initialValues: {
        type: Object,
        default: () => ({
            email: "",
            password: "",
        }),
    },
});
</script>

<style scoped>
.cl-rootBox * {
    box-sizing: border-box;
}
</style>
