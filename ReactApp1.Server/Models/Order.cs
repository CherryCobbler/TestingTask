using System;
using System.ComponentModel.DataAnnotations;

namespace ReactApp1.Server.Models
{
    public class Order
    {
        [Key]
        public int Id { get; set; } 

        [Required(ErrorMessage = "Город отправителя обязателен")]
        [MinLength(1, ErrorMessage = "Город отправителя не может быть пустым")]
        public string SenderCity { get; set; }

        [Required(ErrorMessage = "Адрес отправителя обязателен")]
        [MinLength(1, ErrorMessage = "Адрес отправителя не может быть пустым")]
        public string SenderAddress { get; set; }

        [Required(ErrorMessage = "Город получателя обязателен")]
        public string ReceiverCity { get; set; }

        [Required(ErrorMessage = "Адрес получателя обязателен")]
        public string ReceiverAddress { get; set; }

        [Required(ErrorMessage = "Вес груза обязателен")]
        [Range(0.1, double.MaxValue, ErrorMessage = "Вес должен быть положительным")]
        public double Weight { get; set; }

        [Required(ErrorMessage = "Дата забора груза обязательна")]
        [DataType(DataType.Date)]
        [FutureOrToday(ErrorMessage = "Дата забора не может быть прошлой")]
        public DateTime PickupDate { get; set; }
    }
}
