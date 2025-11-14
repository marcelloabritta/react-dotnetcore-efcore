using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Atividades_api.Models;
using Microsoft.EntityFrameworkCore;

namespace Atividades_api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions options) : base(options)
        {
            
        }

        public DbSet<Atividade> Atividades { get; set; }
    }
}