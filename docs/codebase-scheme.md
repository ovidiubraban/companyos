# CompanyOS Code Scheme

Generated on 2026-06-05T08:45:51.668Z.

## Scope
- Included: `apps/**/*.ts`, `apps/**/*.tsx`, `apps/**/*.js`, `apps/**/*.mjs`, and Prisma `schema.prisma` files
- Excluded: `node_modules`, build output, coverage, generated code, SQL migrations, CSS, HTML, JSON, SVG, YAML, and Bruno request collections

## Totals
- Code files: 50
- Prisma schema files: 1
- Prisma blocks: 4
- classes: 21
- functions: 13
- interfaces: 2
- types: 5
- enums: 0
- variables: 6

## Declaration Index

### Classes
- `AppController` -> [apps/api/src/app.controller.ts](../apps/api/src/app.controller.ts)
- `AppModule` -> [apps/api/src/app.module.ts](../apps/api/src/app.module.ts)
- `AppService` -> [apps/api/src/app.service.ts](../apps/api/src/app.service.ts)
- `AuthController` -> [apps/api/src/auth/auth.controller.ts](../apps/api/src/auth/auth.controller.ts)
- `AuthModule` -> [apps/api/src/auth/auth.module.ts](../apps/api/src/auth/auth.module.ts)
- `AuthService` -> [apps/api/src/auth/auth.service.ts](../apps/api/src/auth/auth.service.ts)
- `CreateUserDto` -> [apps/api/src/users/dto/create-user.dto.ts](../apps/api/src/users/dto/create-user.dto.ts)
- `HealthController` -> [apps/api/src/health/health.controller.ts](../apps/api/src/health/health.controller.ts)
- `HealthModule` -> [apps/api/src/health/health.module.ts](../apps/api/src/health/health.module.ts)
- `HealthService` -> [apps/api/src/health/health.service.ts](../apps/api/src/health/health.service.ts)
- `JwtAuthGuard` -> [apps/api/src/auth/guards/jwt-auth.guard.ts](../apps/api/src/auth/guards/jwt-auth.guard.ts)
- `JwtStrategy` -> [apps/api/src/auth/strategies/jwt.strategy.ts](../apps/api/src/auth/strategies/jwt.strategy.ts)
- `LoginUserDto` -> [apps/api/src/auth/dto/login-user.dto.ts](../apps/api/src/auth/dto/login-user.dto.ts)
- `PrismaModule` -> [apps/api/src/prisma/prisma.module.ts](../apps/api/src/prisma/prisma.module.ts)
- `PrismaService` -> [apps/api/src/prisma/prisma.service.ts](../apps/api/src/prisma/prisma.service.ts)
- `RegisterUserDto` -> [apps/api/src/auth/dto/register-user.dto.ts](../apps/api/src/auth/dto/register-user.dto.ts)
- `UpdateUserDto` -> [apps/api/src/users/dto/update-user.dto.ts](../apps/api/src/users/dto/update-user.dto.ts)
- `User` -> [apps/api/src/users/entities/user.entity.ts](../apps/api/src/users/entities/user.entity.ts)
- `UsersController` -> [apps/api/src/users/users.controller.ts](../apps/api/src/users/users.controller.ts)
- `UsersModule` -> [apps/api/src/users/users.module.ts](../apps/api/src/users/users.module.ts)
- `UsersService` -> [apps/api/src/users/users.service.ts](../apps/api/src/users/users.service.ts)

### Functions
- `App` -> [apps/web/src/App.tsx](../apps/web/src/App.tsx)
- `AppProvider` -> [apps/web/src/app/providers.tsx](../apps/web/src/app/providers.tsx)
- `bootstrap` -> [apps/api/src/main.ts](../apps/api/src/main.ts)
- `Button` -> [apps/web/src/components/ui/button.tsx](../apps/web/src/components/ui/button.tsx)
- `cn` -> [apps/web/src/lib/utils.ts](../apps/web/src/lib/utils.ts)
- `DashboardLayout` -> [apps/web/src/layouts/DashboardLayout.tsx](../apps/web/src/layouts/DashboardLayout.tsx)
- `DashboardPage` -> [apps/web/src/pages/DashboardPage.tsx](../apps/web/src/pages/DashboardPage.tsx)
- `DebugAuth` -> [apps/web/src/components/debug-auth.tsx](../apps/web/src/components/debug-auth.tsx)
- `HomePage` -> [apps/web/src/pages/HomePage.tsx](../apps/web/src/pages/HomePage.tsx)
- `LoginPage` -> [apps/web/src/pages/LoginPage.tsx](../apps/web/src/pages/LoginPage.tsx)
- `messageResponse` -> [apps/api/src/common/responses/message.response.ts](../apps/api/src/common/responses/message.response.ts)
- `Roles` -> [apps/api/src/auth/decorators/roles.decorator.ts](../apps/api/src/auth/decorators/roles.decorator.ts)
- `toUserResponse` -> [apps/api/src/users/users.mapper.ts](../apps/api/src/users/users.mapper.ts)

### Interfaces
- `AuthState` -> [apps/web/src/features/auth/stores/auth-store.tsx](../apps/web/src/features/auth/stores/auth-store.tsx)
- `User` -> [apps/web/src/features/auth/types/user.ts](../apps/web/src/features/auth/types/user.ts)

### Types
- `AppProviderProps` -> [apps/web/src/app/providers.tsx](../apps/web/src/app/providers.tsx)
- `AuthenticatedUser` -> [apps/api/src/auth/types/authenticated-user.type.ts](../apps/api/src/auth/types/authenticated-user.type.ts)
- `jwtPayload` -> [apps/api/src/auth/strategies/jwt.strategy.ts](../apps/api/src/auth/strategies/jwt.strategy.ts)
- `UserResponseInput` -> [apps/api/src/users/users.mapper.ts](../apps/api/src/users/users.mapper.ts)
- `UserRole` -> [apps/web/src/features/auth/types/user.ts](../apps/web/src/features/auth/types/user.ts)

### Variables
- `buttonVariants` -> [apps/web/src/components/ui/button.tsx](../apps/web/src/components/ui/button.tsx)
- `CurrentUser` -> [apps/api/src/auth/decorators/current-user.decorator.ts](../apps/api/src/auth/decorators/current-user.decorator.ts)
- `queryClient` -> [apps/web/src/app/providers.tsx](../apps/web/src/app/providers.tsx)
- `ROLES_KEY` -> [apps/api/src/auth/decorators/roles.decorator.ts](../apps/api/src/auth/decorators/roles.decorator.ts)
- `router` -> [apps/web/src/app/router.tsx](../apps/web/src/app/router.tsx)
- `useAuthStore` -> [apps/web/src/features/auth/stores/auth-store.tsx](../apps/web/src/features/auth/stores/auth-store.tsx)

## File Map

### Prisma Schema

#### [apps/api/prisma/schema.prisma](../apps/api/prisma/schema.prisma)
- `generator client`
  - `provider = "prisma-client"`
  - `output   = "../generated/prisma"`
  - `moduleFormat = "cjs"`
- `datasource db`
  - `provider = "postgresql"`
- `model User`
  - `id String @id @default(cuid())`
  - `email String @unique`
  - `firstName String`
  - `lastName String`
  - `passwordHash String?`
  - `role UserRole @default(MEMBER)`
  - `createdAt DateTime @default(now())`
  - `updatedAt DateTime @updatedAt`
- `enum UserRole`
  - `OWNER`
  - `ADMIN`
  - `MEMBER`

### API Source

#### [apps/api/src/app.controller.spec.ts](../apps/api/src/app.controller.spec.ts)
- Local imports: `./app.controller`, `./app.service`
- External imports: `@nestjs/testing`
- No top-level declarations
- Top-level call: `describe(...)`

#### [apps/api/src/app.controller.ts](../apps/api/src/app.controller.ts)
- Local imports: `./app.service`
- External imports: `@nestjs/common`
- `class AppController [export]`
  - `Role: Nest controller`
  - `Decorators: @Controller()`
  - `Constructor: (private readonly appService: AppService)`
  - `Route GET /: getHello() => string`

#### [apps/api/src/app.module.ts](../apps/api/src/app.module.ts)
- Local imports: `./app.controller`, `./app.service`, `./health/health.module`, `./prisma/prisma.module`, `./users/users.module`, `./auth/auth.module`
- External imports: `@nestjs/common`, `@nestjs/config`
- `class AppModule [export]`
  - `Role: Nest module`
  - `Decorators: @Module({ imports: [ ConfigModule.forRoot({ isGlobal: true, }), HealthModule, PrismaModule, UsersModule, AuthModule, ], controllers: [AppController], providers: [AppService], })`
  - `Imports: ConfigModule.forRoot({ isGlobal: true, }), HealthModule, PrismaModule, UsersModule, AuthModule`
  - `Controllers: AppController`
  - `Providers: AppService`

#### [apps/api/src/app.service.ts](../apps/api/src/app.service.ts)
- External imports: `@nestjs/common`
- `class AppService [export]`
  - `Role: Nest service`
  - `Decorators: @Injectable()`
  - `Method: getHello() => string`

#### [apps/api/src/auth/auth.controller.ts](../apps/api/src/auth/auth.controller.ts)
- Local imports: `./auth.service`, `./dto/register-user.dto`, `./guards/jwt-auth.guard`, `./dto/login-user.dto`, `./decorators/current-user.decorator`, `./types/authenticated-user.type`
- External imports: `@nestjs/common`
- `class AuthController [export]`
  - `Role: Nest controller`
  - `Decorators: @Controller('auth')`
  - `Constructor: (private readonly authService: AuthService)`
  - `Route POST /auth/register: create(@Body() registerUserDto: RegisterUserDto) => inferred`
  - `Route POST /auth/login: login(@Body() loginUserDto: LoginUserDto) => inferred`
  - `Route GET /auth/me: me(@CurrentUser() user: AuthenticatedUser) => inferred; decorators: @UseGuards(JwtAuthGuard)`

#### [apps/api/src/auth/auth.module.ts](../apps/api/src/auth/auth.module.ts)
- Local imports: `./auth.controller`, `./auth.service`, `../users/users.module`, `./strategies/jwt.strategy`
- External imports: `@nestjs/common`, `@nestjs/jwt`, `@nestjs/config`
- `class AuthModule [export]`
  - `Role: Nest module`
  - `Decorators: @Module({ imports: [ UsersModule, JwtModule.registerAsync({ imports: [ConfigModule], inject: [ConfigService], useFactory: (configService: ConfigService) => ({ secret: configService.getOrThrow<string>('JWT'), signOptions: { expiresIn: '15m', }, }), }), ], controllers: [AuthController], providers: [AuthService, JwtStrategy], })`
  - `Imports: UsersModule, JwtModule.registerAsync({ imports: [ConfigModule], inject: [ConfigService], useFactory: (configService: ConfigService) => ({ secret: config…`
  - `Controllers: AuthController`
  - `Providers: AuthService, JwtStrategy`

#### [apps/api/src/auth/auth.service.ts](../apps/api/src/auth/auth.service.ts)
- Local imports: `../users/users.service`, `./dto/register-user.dto`, `./dto/login-user.dto`, `../users/users.mapper`, `./types/authenticated-user.type`
- External imports: `@nestjs/common`, `@nestjs/common`, `@nestjs/jwt`, `argon2`
- `class AuthService [export]`
  - `Role: Nest service`
  - `Decorators: @Injectable()`
  - `Constructor: (private readonly usersService: UsersService, private readonly jwtService: JwtService)`
  - `Method: async register(registerUserDto: RegisterUserDto) => inferred`
  - `Method: async login(loginUserDto: LoginUserDto) => inferred`
  - `Method: async getMe(user: AuthenticatedUser) => inferred`

#### [apps/api/src/auth/decorators/current-user.decorator.ts](../apps/api/src/auth/decorators/current-user.decorator.ts)
- Local imports: `../types/authenticated-user.type`
- External imports: `@nestjs/common`
- `variable CurrentUser [export, const]`
  - `Role: Decorator factory`
  - `Initializer: createParamDecorator(...)`

#### [apps/api/src/auth/decorators/roles.decorator.ts](../apps/api/src/auth/decorators/roles.decorator.ts)
- `variable ROLES_KEY [export, const]`
  - `Type: string`
  - `Role: Decorator factory`
  - `Initializer: 'roles'`
- `function Roles [export]`
  - `Signature: Roles(...roles: ) => inferred`
- Parse diagnostics: `1`

#### [apps/api/src/auth/dto/login-user.dto.ts](../apps/api/src/auth/dto/login-user.dto.ts)
- External imports: `class-validator`
- `class LoginUserDto [export]`
  - `Role: DTO`
  - `Property: email: string; decorators: @IsEmail()`
  - `Property: password: string; decorators: @IsString(), @MinLength(8)`

#### [apps/api/src/auth/dto/register-user.dto.ts](../apps/api/src/auth/dto/register-user.dto.ts)
- External imports: `class-validator`
- `class RegisterUserDto [export]`
  - `Role: DTO`
  - `Property: email: string; decorators: @IsEmail()`
  - `Property: firstName: string; decorators: @IsString(), @MinLength(2)`
  - `Property: lastName: string; decorators: @IsString(), @MinLength(2)`
  - `Property: password: string; decorators: @IsString(), @MinLength(8)`

#### [apps/api/src/auth/guards/jwt-auth.guard.ts](../apps/api/src/auth/guards/jwt-auth.guard.ts)
- External imports: `@nestjs/common`, `@nestjs/passport`
- `class JwtAuthGuard [export]`
  - `Role: Nest guard`
  - `Decorators: @Injectable()`
  - `Extends: AuthGuard('jwt')`

#### [apps/api/src/auth/strategies/jwt.strategy.ts](../apps/api/src/auth/strategies/jwt.strategy.ts)
- Local imports: `../types/authenticated-user.type`
- External imports: `@nestjs/common`, `@nestjs/passport`, `passport-jwt`, `@nestjs/config`
- `type jwtPayload`
  - `Definition: { sub: string; email: string; role: string; }`
- `class JwtStrategy [export]`
  - `Role: Passport strategy`
  - `Decorators: @Injectable()`
  - `Extends: PassportStrategy(Strategy)`
  - `Constructor: (private readonly configService: ConfigService)`
  - `Method: validate(payload: jwtPayload) => AuthenticatedUser`

#### [apps/api/src/auth/types/authenticated-user.type.ts](../apps/api/src/auth/types/authenticated-user.type.ts)
- `type AuthenticatedUser [export]`
  - `Definition: { userId: string; email: string; role: string; }`

#### [apps/api/src/common/responses/message.response.ts](../apps/api/src/common/responses/message.response.ts)
- `function messageResponse [export]`
  - `Signature: messageResponse(message: string) => inferred`

#### [apps/api/src/health/health.controller.spec.ts](../apps/api/src/health/health.controller.spec.ts)
- Local imports: `./health.controller`
- External imports: `@nestjs/testing`
- No top-level declarations
- Top-level call: `describe(...)`

#### [apps/api/src/health/health.controller.ts](../apps/api/src/health/health.controller.ts)
- Local imports: `./health.service`
- External imports: `@nestjs/common`
- `class HealthController [export]`
  - `Role: Nest controller`
  - `Decorators: @Controller('health')`
  - `Constructor: (private readonly healthService: HealthService)`
  - `Route GET /health: getHealth() => inferred`

#### [apps/api/src/health/health.module.ts](../apps/api/src/health/health.module.ts)
- Local imports: `./health.controller`, `./health.service`
- External imports: `@nestjs/common`
- `class HealthModule [export]`
  - `Role: Nest module`
  - `Decorators: @Module({ controllers: [HealthController], providers: [HealthService], })`
  - `Controllers: HealthController`
  - `Providers: HealthService`

#### [apps/api/src/health/health.service.spec.ts](../apps/api/src/health/health.service.spec.ts)
- Local imports: `./health.service`
- External imports: `@nestjs/testing`
- No top-level declarations
- Top-level call: `describe(...)`

#### [apps/api/src/health/health.service.ts](../apps/api/src/health/health.service.ts)
- External imports: `@nestjs/common`, `@nestjs/config`
- `class HealthService [export]`
  - `Role: Nest service`
  - `Decorators: @Injectable()`
  - `Constructor: (private readonly configService: ConfigService)`
  - `Method: getHealthStatus() => inferred`

#### [apps/api/src/main.ts](../apps/api/src/main.ts)
- Local imports: `./app.module`
- External imports: `@nestjs/core`, `@nestjs/common`
- `function bootstrap`
  - `Signature: async bootstrap() => inferred`
  - `Role: Application bootstrap`
- Top-level call: `bootstrap(...)`

#### [apps/api/src/prisma/prisma.module.ts](../apps/api/src/prisma/prisma.module.ts)
- Local imports: `./prisma.service`
- External imports: `@nestjs/common`
- `class PrismaModule [export]`
  - `Role: Nest module`
  - `Decorators: @Global(), @Module({ providers: [PrismaService], exports: [PrismaService], })`
  - `Providers: PrismaService`
  - `Exports: PrismaService`

#### [apps/api/src/prisma/prisma.service.ts](../apps/api/src/prisma/prisma.service.ts)
- Local imports: `../../generated/prisma/client`
- External imports: `@nestjs/common`, `@prisma/adapter-pg`
- `class PrismaService [export]`
  - `Role: Nest service`
  - `Decorators: @Injectable()`
  - `Extends: PrismaClient`
  - `Implements: OnModuleInit`
  - `Constructor: ()`
  - `Method: async onModuleInit() => inferred`

#### [apps/api/src/users/dto/create-user.dto.ts](../apps/api/src/users/dto/create-user.dto.ts)
- External imports: `class-validator`
- `class CreateUserDto [export]`
  - `Role: DTO`
  - `Property: email: string; decorators: @IsEmail()`
  - `Property: firstName: string; decorators: @IsString(), @MinLength(2)`
  - `Property: lastName: string; decorators: @IsString(), @MinLength(2)`
  - `Property: password: string; decorators: @IsString(), @MinLength(8)`

#### [apps/api/src/users/dto/update-user.dto.ts](../apps/api/src/users/dto/update-user.dto.ts)
- External imports: `class-validator`
- `class UpdateUserDto [export]`
  - `Role: DTO`
  - `Property: email: string; decorators: @IsEmail()`
  - `Property: firstName: string; decorators: @IsString(), @MinLength(2)`
  - `Property: lastName: string; decorators: @IsString(), @MinLength(2)`

#### [apps/api/src/users/entities/user.entity.ts](../apps/api/src/users/entities/user.entity.ts)
- `class User [export]`
  - `Role: Entity`

#### [apps/api/src/users/users.controller.spec.ts](../apps/api/src/users/users.controller.spec.ts)
- Local imports: `./users.controller`, `./users.service`
- External imports: `@nestjs/testing`
- No top-level declarations
- Top-level call: `describe(...)`

#### [apps/api/src/users/users.controller.ts](../apps/api/src/users/users.controller.ts)
- Local imports: `./users.service`, `./dto/update-user.dto`, `../auth/guards/jwt-auth.guard`
- External imports: `@nestjs/common`
- `class UsersController [export]`
  - `Role: Nest controller`
  - `Decorators: @UseGuards(JwtAuthGuard), @Controller('users')`
  - `Constructor: (private readonly usersService: UsersService)`
  - `Route GET /users: findAll() => inferred`
  - `Route GET /users/:id: findOne(@Param('id') id: string) => inferred`
  - `Route PATCH /users/:id: update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) => inferred`
  - `Route DELETE /users/:id: remove(@Param('id') id: string) => inferred`

#### [apps/api/src/users/users.mapper.ts](../apps/api/src/users/users.mapper.ts)
- `type UserResponseInput`
  - `Definition: { id: string; email: string; firstName: string; lastName: string; role: string; createdAt: Date; updatedAt: Date; }`
- `function toUserResponse [export]`
  - `Signature: toUserResponse(user: UserResponseInput) => inferred`

#### [apps/api/src/users/users.module.ts](../apps/api/src/users/users.module.ts)
- Local imports: `./users.service`, `./users.controller`
- External imports: `@nestjs/common`
- `class UsersModule [export]`
  - `Role: Nest module`
  - `Decorators: @Module({ controllers: [UsersController], providers: [UsersService], exports: [UsersService], })`
  - `Controllers: UsersController`
  - `Providers: UsersService`
  - `Exports: UsersService`

#### [apps/api/src/users/users.service.spec.ts](../apps/api/src/users/users.service.spec.ts)
- Local imports: `./users.service`
- External imports: `@nestjs/testing`
- No top-level declarations
- Top-level call: `describe(...)`

#### [apps/api/src/users/users.service.ts](../apps/api/src/users/users.service.ts)
- Local imports: `./dto/create-user.dto`, `./dto/update-user.dto`, `../prisma/prisma.service`, `./users.mapper`, `../common/responses/message.response`
- External imports: `@nestjs/common`, `@prisma/client/runtime/client`, `argon2`
- `class UsersService [export]`
  - `Role: Nest service`
  - `Decorators: @Injectable()`
  - `Constructor: (private readonly prisma: PrismaService)`
  - `Method: async findAll() => inferred`
  - `Method: async findOne(id: string) => inferred`
  - `Method: async findByEmail(email: string) => inferred`
  - `Method: async create(createUserDto: CreateUserDto) => inferred`
  - `Method: async update(id: string, updateUserDto: UpdateUserDto) => inferred`
  - `Method: async remove(id: string) => inferred`

### API Tests

#### [apps/api/test/app.e2e-spec.ts](../apps/api/test/app.e2e-spec.ts)
- Local imports: `./../src/app.module`
- External imports: `@nestjs/testing`, `@nestjs/common`, `supertest`, `supertest/types`
- No top-level declarations
- Top-level call: `describe(...)`

### API Config

#### [apps/api/eslint.config.mjs](../apps/api/eslint.config.mjs)
- External imports: `@eslint/js`, `eslint-plugin-prettier/recommended`, `globals`, `typescript-eslint`
- `Default export: tseslint.config(...)`
- No top-level declarations

#### [apps/api/prisma.config.ts](../apps/api/prisma.config.ts)
- External imports: `dotenv/config`, `prisma/config`
- `Default export: defineConfig(...)`
- No top-level declarations

### Web Source

#### [apps/web/src/App.tsx](../apps/web/src/App.tsx)
- Local imports: `@/app/router`, `@/app/providers`
- External imports: `react-router`
- `Default export: App`
- `function App`
  - `Signature: App() => inferred`
  - `Role: React component`

#### [apps/web/src/app/providers.tsx](../apps/web/src/app/providers.tsx)
- External imports: `@tanstack/react-query`, `react`
- `Default export: AppProvider`
- `variable queryClient [const]`
  - `Initializer: new QueryClient()`
- `type AppProviderProps`
  - `Definition: { children: ReactNode }`
- `function AppProvider`
  - `Signature: AppProvider({children}: AppProviderProps) => inferred`
  - `Role: React component`

#### [apps/web/src/app/router.tsx](../apps/web/src/app/router.tsx)
- Local imports: `@/pages/HomePage`, `@/pages/LoginPage`, `@/pages/DashboardPage`, `@/layouts/DashboardLayout`
- External imports: `react-router`
- `variable router [export, const]`
  - `Role: React router instance`
  - `Initializer: createBrowserRouter(...)`
  - `Route: / -> HomePage`
  - `Route: /login -> LoginPage`
  - `Layout route: DashboardLayout`
  - `Route: /dashboard -> DashboardPage`

#### [apps/web/src/components/debug-auth.tsx](../apps/web/src/components/debug-auth.tsx)
- Local imports: `@/features/auth/stores/auth-store`, `@/components/ui/button`
- `function DebugAuth [export]`
  - `Signature: DebugAuth() => inferred`
  - `Role: React component`

#### [apps/web/src/components/ui/button.tsx](../apps/web/src/components/ui/button.tsx)
- Local imports: `@/lib/utils`
- External imports: `react`, `class-variance-authority`, `radix-ui`
- `variable buttonVariants [const]`
  - `Initializer: cva(...)`
- `function Button`
  - `Signature: Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) => inferred`
  - `Role: React component`

#### [apps/web/src/features/auth/stores/auth-store.tsx](../apps/web/src/features/auth/stores/auth-store.tsx)
- Local imports: `../types/user`
- External imports: `zustand`
- `interface AuthState`
  - `Member: user: User | null,`
  - `Member: token: string | null,`
  - `Member: setUser: (user: User | null) => void`
  - `Member: setToken: (token: string | null) => void`
  - `Member: logout: () => void`
- `variable useAuthStore [export, const]`
  - `Role: Zustand store`
  - `Initializer: create(...)`
  - `Store initializer: create(...)`
  - `Store signature: useAuthStore(set: inferred) => inferred`

#### [apps/web/src/features/auth/types/user.ts](../apps/web/src/features/auth/types/user.ts)
- `type UserRole [export]`
  - `Definition: | "OWNER" | "ADMIN" | "MEMBER"`
- `interface User [export]`
  - `Member: id: string,`
  - `Member: email: string,`
  - `Member: firstName: string,`
  - `Member: lastName: string,`
  - `Member: role: UserRole`

#### [apps/web/src/layouts/DashboardLayout.tsx](../apps/web/src/layouts/DashboardLayout.tsx)
- External imports: `react-router`
- `Default export: DashboardLayout`
- `function DashboardLayout`
  - `Signature: DashboardLayout() => inferred`
  - `Role: React component`

#### [apps/web/src/lib/utils.ts](../apps/web/src/lib/utils.ts)
- External imports: `clsx`, `tailwind-merge`
- `function cn [export]`
  - `Signature: cn(...inputs: ClassValue[]) => inferred`

#### [apps/web/src/main.tsx](../apps/web/src/main.tsx)
- Local imports: `./index.css`, `./App.tsx`
- External imports: `react`, `react-dom/client`
- No top-level declarations
- Top-level call: `createRoot(document.getElementById('root')!).render(...)`

#### [apps/web/src/pages/DashboardPage.tsx](../apps/web/src/pages/DashboardPage.tsx)
- Local imports: `@/components/debug-auth`
- `Default export: DashboardPage`
- `function DashboardPage`
  - `Signature: DashboardPage() => inferred`
  - `Role: React component`

#### [apps/web/src/pages/HomePage.tsx](../apps/web/src/pages/HomePage.tsx)
- Local imports: `@/components/ui/button`
- `Default export: HomePage`
- `function HomePage`
  - `Signature: HomePage() => inferred`
  - `Role: React component`

#### [apps/web/src/pages/LoginPage.tsx](../apps/web/src/pages/LoginPage.tsx)
- `Default export: LoginPage`
- `function LoginPage`
  - `Signature: LoginPage() => inferred`
  - `Role: React component`

### Web Config

#### [apps/web/eslint.config.js](../apps/web/eslint.config.js)
- External imports: `@eslint/js`, `globals`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `typescript-eslint`, `eslint/config`
- `Default export: defineConfig(...)`
- No top-level declarations

#### [apps/web/vite.config.ts](../apps/web/vite.config.ts)
- External imports: `url`, `@tailwindcss/vite`, `vite`, `@vitejs/plugin-react`
- `Default export: defineConfig(...)`
- No top-level declarations
