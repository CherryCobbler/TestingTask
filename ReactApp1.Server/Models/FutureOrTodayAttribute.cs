using System;
using System.ComponentModel.DataAnnotations;

namespace ReactApp1.Server.Models
{
    public class FutureOrTodayAttribute : ValidationAttribute
    {
        protected override ValidationResult IsValid(object value, ValidationContext validationContext)
        {
            if (value is DateTime dateTime)
            {
                if (dateTime.Date < DateTime.Today)
                    return new ValidationResult(ErrorMessage ?? "Дата забора груза не может быть в прошлом");
            }
            return ValidationResult.Success;
        }
    }
}
