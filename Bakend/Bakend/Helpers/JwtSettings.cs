namespace Backend.Helpers
{
    /// 
    /// JWT configuration settings
    /// 
    public class JwtSettings
    {
        /// 
        /// Secret key for token generation
        /// 
        public string Key { get; set; } = string.Empty;

        /// 
        /// Token issuer
        /// 
        public string Issuer { get; set; } = string.Empty;

        /// 
        /// Token audience
        /// 
        public string Audience { get; set; } = string.Empty;

        /// 
        /// Token duration in minutes
        /// 
        public int DurationInMinutes { get; set; }
    }
}