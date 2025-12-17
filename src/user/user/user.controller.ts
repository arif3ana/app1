import { Controller, Get, Header, HttpCode, Param, Post, Query, Redirect } from '@nestjs/common';

@Controller('/api/users')
export class UserController {

    @Get('/sample-response')
    @Header("Content-Type", "application/json")
    @HttpCode(200)
    sampleResponse(): Record<string, string> {
        return {
            data: "Hello Json"
        }
    }

    @Get('/redirect')
    @Redirect()
    redirect() {
        return {
            url: "/api/users/sample-response",
            statusCode: 301
        }
    }

    @Get()
    GetTable(): string {
        return "Hello Nest Js"
    }

    @Post("/sample")
    PostDate(): string {
        return "Post Data"
    }

    @Get('/hello')
    sayHello(@Query('name') name: string): string {
        return `Hello ${name}`
    }

    @Get('/:id') // best practice untuk mengambil parameter url
    GetById(@Param('id') id: string): string {
        return `Get ${id}`;
    }
}
