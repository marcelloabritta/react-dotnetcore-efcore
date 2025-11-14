using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace Atividades_api.Models
{
    public class Atividade
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public required string Title { get; set; }
        [Required]
        public required string Description { get; set; }
        [Required]
        public Priority Priority { get; set; }
    }
    
    public enum Priority
    {
        Baixa,
        Normal,
        Alta
    }
    
}