var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddOpenApi();                // génère le document OpenAPI depuis ton code


var app = builder.Build();
if (app.Environment.IsDevelopment())          // en développement UNIQUEMENT
{
    app.MapOpenApi();                         // expose le document (JSON) sur /openapi/v1.json
    app.UseSwaggerUI(o => o.SwaggerEndpoint("/openapi/v1.json", "v1"));
                                              // → http://localhost:5080/swagger (la page interactive)
}
app.MapControllers();
app.Run();
