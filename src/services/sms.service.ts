import logger from "../core/utils/logger";

/**
 * SMS service for sending text messages
 */
export class SMSService {
  private static instance: SMSService;
  private provider: SMSProvider;
  private config: SMSConfig;
  private client: any;

  private constructor(config?: SMSConfig) {
    this.config = config || this.getDefaultConfig();
    this.provider = this.config.provider || SMSProvider.TWILIO;
    this.initializeClient();
  }

  /**
   * Get singleton instance of SMSService
   */
  static getInstance(config?: SMSConfig): SMSService {
    if (!SMSService.instance) {
      SMSService.instance = new SMSService(config);
    }
    return SMSService.instance;
  }

  /**
   * Initialize SMS client based on provider
   */
  private initializeClient(): void {
    try {
      switch (this.provider) {
        case SMSProvider.TWILIO:
          // In production, you'd import Twilio SDK
          // const twilio = require('twilio');
          // this.client = twilio(this.config.twilio?.accountSid, this.config.twilio?.authToken);
          this.client = this.createMockTwilioClient();
          break;
        
        case SMSProvider.AWS_SNS:
          // AWS SNS configuration would go here
          this.client = this.createMockSNSClient();
          break;
        
        case SMSProvider.MESSAGEBIRD:
          // MessageBird configuration would go here
          this.client = this.createMockMessageBirdClient();
          break;
        
        default:
          throw new Error(`Unknown SMS provider: ${this.provider}`);
      }

      logger.info(`SMS service initialized with provider: ${this.provider}`);
    } catch (error) {
      logger.error('Failed to initialize SMS service:', error);
      throw new SMSServiceError('SMS service initialization failed', error);
    }
  }

  /**
   * Send an SMS message
   * @param to Recipient phone number
   * @param message Message content
   * @param options Additional options
   */
  async send(
    to: string,
    message: string,
    options?: SendSMSOptions
  ): Promise<SMSResult> {
    const phoneNumber = this.formatPhoneNumber(to);
    
    if (!this.validatePhoneNumber(phoneNumber)) {
      throw new SMSServiceError(`Invalid phone number: ${to}`);
    }

    if (message.length > 1600) {
      throw new SMSServiceError('Message too long (max 1600 characters)');
    }

    try {
      let result: any;

      switch (this.provider) {
        case SMSProvider.TWILIO:
          result = await this.sendViaTwilio(phoneNumber, message, options);
          break;
        
        case SMSProvider.AWS_SNS:
          result = await this.sendViaSNS(phoneNumber, message, options);
          break;
        
        case SMSProvider.MESSAGEBIRD:
          result = await this.sendViaMessageBird(phoneNumber, message, options);
          break;
      }

      logger.info(`SMS sent successfully to ${phoneNumber}`, {
        messageId: result.messageId,
        provider: this.provider,
      });

      return {
        success: true,
        messageId: result.messageId,
        to: phoneNumber,
        status: result.status,
        segments: Math.ceil(message.length / 160),
      };
    } catch (error) {
      logger.error('Failed to send SMS:', error);
      throw new SMSServiceError('Failed to send SMS', error);
    }
  }

  /**
   * Send OTP (One-Time Password) via SMS
   * @param to Recipient phone number
   * @param otp OTP code
   * @param options OTP options
   */
  async sendOTP(
    to: string,
    otp: string,
    options?: OTPOptions
  ): Promise<SMSResult> {
    const {
      appName = 'Our App',
      expiryMinutes = 10,
      template,
    } = options || {};

    let message: string;

    if (template) {
      message = template
        .replace('{{otp}}', otp)
        .replace('{{appName}}', appName)
        .replace('{{expiry}}', expiryMinutes.toString());
    } else {
      message = `Your ${appName} verification code is: ${otp}. This code will expire in ${expiryMinutes} minutes. Do not share this code with anyone.`;
    }

    return this.send(to, message, {
      priority: 'high',
      type: 'transactional',
    });
  }

  /**
   * Send bulk SMS messages
   * @param recipients List of recipients
   * @param message Message content
   */
  async sendBulk(
    recipients: string[],
    message: string,
    options?: SendSMSOptions
  ): Promise<BulkSMSResult> {
    const results: SMSResult[] = [];
    const failed: Array<{ phone: string; error: string }> = [];

    for (const recipient of recipients) {
      try {
        const result = await this.send(recipient, message, options);
        results.push(result);
      } catch (error) {
        failed.push({
          phone: recipient,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    }

    return {
      sent: results.length,
      failed: failed.length,
      failures: failed,
      results,
    };
  }

  /**
   * Check SMS delivery status
   * @param messageId Message ID
   */
  async checkStatus(messageId: string): Promise<SMSStatus> {
    try {
      // Implementation would depend on provider
      // This is a mock implementation
      return {
        messageId,
        status: 'delivered',
        deliveredAt: new Date(),
        errorCode: null,
        errorMessage: null,
      };
    } catch (error) {
      logger.error('Failed to check SMS status:', error);
      throw new SMSServiceError('Failed to check SMS status', error);
    }
  }

  /**
   * Format phone number to E.164 format
   */
  private formatPhoneNumber(phone: string): string {
    // Remove all non-numeric characters
    let cleaned = phone.replace(/\D/g, '');
    
    // Add country code if not present (assuming US for example)
    if (!cleaned.startsWith('1') && cleaned.length === 10) {
      cleaned = '1' + cleaned;
    }
    
    return '+' + cleaned;
  }

  /**
   * Validate phone number format
   */
  private validatePhoneNumber(phone: string): boolean {
    // Basic E.164 format validation
    const e164Regex = /^\+[1-9]\d{1,14}$/;
    return e164Regex.test(phone);
  }

  // Provider-specific sending methods (mock implementations)
  private async sendViaTwilio(to: string, message: string, options?: SendSMSOptions): Promise<any> {
    // Mock implementation
    return {
      messageId: `twilio_${Date.now()}`,
      status: 'sent',
    };
  }

  private async sendViaSNS(to: string, message: string, options?: SendSMSOptions): Promise<any> {
    // Mock implementation
    return {
      messageId: `sns_${Date.now()}`,
      status: 'sent',
    };
  }

  private async sendViaMessageBird(to: string, message: string, options?: SendSMSOptions): Promise<any> {
    // Mock implementation
    return {
      messageId: `mb_${Date.now()}`,
      status: 'sent',
    };
  }

  // Mock client creators
  private createMockTwilioClient(): any {
    return { messages: { create: async () => ({ sid: 'mock_sid' }) } };
  }

  private createMockSNSClient(): any {
    return { publish: async () => ({ MessageId: 'mock_id' }) };
  }

  private createMockMessageBirdClient(): any {
    return { messages: { create: async () => ({ id: 'mock_id' }) } };
  }

  private getDefaultConfig(): SMSConfig {
    return {
      provider: SMSProvider.TWILIO,
      twilio: {
        accountSid: process.env.TWILIO_ACCOUNT_SID || '',
        authToken: process.env.TWILIO_AUTH_TOKEN || '',
        fromNumber: process.env.TWILIO_PHONE_NUMBER || '',
      },
    };
  }
}

// Types and Interfaces
export enum SMSProvider {
  TWILIO = 'twilio',
  AWS_SNS = 'aws-sns',
  MESSAGEBIRD = 'messagebird',
  VONAGE = 'vonage',
}

export interface SMSConfig {
  provider?: SMSProvider;
  twilio?: {
    accountSid: string;
    authToken: string;
    fromNumber: string;
  };
  awsSns?: {
    region: string;
    accessKeyId: string;
    secretAccessKey: string;
  };
  messageBird?: {
    apiKey: string;
    originator: string;
  };
}

export interface SendSMSOptions {
  from?: string;
  priority?: 'normal' | 'high';
  type?: 'transactional' | 'promotional';
  scheduledTime?: Date;
}

export interface SMSResult {
  success: boolean;
  messageId: string;
  to: string;
  status: string;
  segments: number;
}

export interface OTPOptions {
  appName?: string;
  expiryMinutes?: number;
  template?: string;
}

export interface BulkSMSResult {
  sent: number;
  failed: number;
  failures: Array<{ phone: string; error: string }>;
  results: SMSResult[];
}

export interface SMSStatus {
  messageId: string;
  status: 'pending' | 'sent' | 'delivered' | 'failed';
  deliveredAt?: Date;
  errorCode?: string | null;
  errorMessage?: string | null;
}

export class SMSServiceError extends Error {
  constructor(message: string, public cause?: any) {
    super(message);
    this.name = 'SMSServiceError';
  }
}

// Export singleton instance
export const smsService = SMSService.getInstance();

/**
 * Example usage:
 * 
 * import { smsService } from '@/services/sms';
 * 
 * // Send OTP
 * await smsService.sendOTP('+1234567890', '123456', {
 *   appName: 'MyApp',
 *   expiryMinutes: 5
 * });
 * 
 * // Send regular SMS
 * await smsService.send('+1234567890', 'Your order has been shipped!');
 * 
 * // Send bulk SMS
 * const result = await smsService.sendBulk(
 *   ['+1234567890', '+0987654321'],
 *   'Limited time offer! Get 20% off today.'
 * );
 */

