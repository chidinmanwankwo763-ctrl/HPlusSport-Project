using HPlusSport.API.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Registers controllers as services for dependency injection

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
// Adds support for endpoint exploration and API documentation

builder.Services.AddSwaggerGen();
// 1. Get the connection string from appsettings.json
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// 2. Configure ShopContext to use SQL Server instead of InMemory
builder.Services.AddDbContext<ShopContext>(options =>
    options.UseSqlServer(connectionString));

builder.Services.AddCors(options => options.AddPolicy("AllowAll",
    p => p.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader()));


var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    // Enables Swagger and Swagger UI only in development environment for API documentation and testing
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
// Enforces HTTPS for all incoming requests

app.UseAuthorization();
// Adds authorization middleware to the request pipeline

app.MapControllers();
// Maps the controller routes to the endpoints

// ... later in the file, before app.Run() ...
app.UseCors("AllowAll");

app.UseDefaultFiles(); // This tells the app to look for index.html automatically
app.UseStaticFiles();  // This allows the app to serve HTML, CSS, and JS files
app.Run();
// Runs the application
